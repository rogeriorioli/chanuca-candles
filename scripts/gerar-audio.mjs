// Gera os áudios em hebraico das 3 bênçãos com a Gemini TTS.
// Uso:  GEMINI_API_KEY=sua_chave node scripts/gerar-audio.mjs
// Opcional: TTS_MODEL=... TTS_VOICE=...
// Os arquivos vão para public/audio/bencao-N.wav e entram no site automaticamente.
import { mkdir, writeFile, readFile } from 'node:fs/promises';

// Lê GEMINI_API_KEY de .env.local ou .env se não estiver no ambiente.
for (const name of ['.env.local', '.env']) {
  if (process.env.GEMINI_API_KEY) break;
  try {
    const env = await readFile(new URL(`../${name}`, import.meta.url), 'utf8');
    const m = env.match(/^GEMINI_API_KEY\s*=\s*"?([^"\r\n]+)"?/m);
    if (m) process.env.GEMINI_API_KEY = m[1].trim();
  } catch { /* arquivo ausente */ }
}

const key = process.env.GEMINI_API_KEY;
if (!key) {
  console.error('Defina GEMINI_API_KEY.');
  process.exit(1);
}
// Tenta cada modelo TTS até um funcionar com a sua chave.
const candidates = process.env.TTS_MODEL
  ? [process.env.TTS_MODEL]
  : ['gemini-2.5-flash-preview-tts', 'gemini-2.5-pro-preview-tts', 'gemini-3.8-flash-tts'];
const voice = process.env.TTS_VOICE || 'Charon';

// Extrai os textos em hebraico direto do PrayerModal para não duplicar.
const src = await readFile(new URL('../src/components/PrayerModal.jsx', import.meta.url), 'utf8');
const hebrew = [...src.matchAll(/he: "([^"]+)"/g)].map((m) => m[1]);
if (hebrew.length !== 3) throw new Error(`Esperava 3 bênçãos, achei ${hebrew.length}`);

await mkdir(new URL('../public/audio/', import.meta.url), { recursive: true });

// Os modelos mais antigos usam prebuiltVoiceConfig; os novos, "voice".
const voiceShapes = [
  { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } },
  { voiceConfig: { voice } },
];

// PCM cru (16 bits, 24 kHz, mono) -> WAV.
const pcmToWav = (pcm) => {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8);
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(24000, 24); h.writeUInt32LE(48000, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
};

const synth = async (model, speechConfig, text) => {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: `Read slowly and solemnly, as a blessing, in Hebrew with Sephardic pronunciation (tav without dagesh pronounced as T, not S; kamatz as A; Ashkenazi vowel shifts avoided): ${text}` }] }],
      generationConfig: { responseModalities: ['AUDIO'], speechConfig },
    }),
  });
  if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 200)}`);
  const json = await res.json();
  const b64 = json.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!b64) throw new Error('resposta sem áudio');
  const buf = Buffer.from(b64, 'base64');
  return buf.subarray(0, 4).toString() === 'RIFF' ? buf : pcmToWav(buf);
};

// Descobre uma combinação (modelo, formato) que funcione com a sua chave, usando a 1ª bênção.
let working = null;
for (const model of candidates) {
  for (const shape of voiceShapes) {
    try {
      const wav = await synth(model, shape, hebrew[0]);
      working = { model, shape, first: wav };
      console.log(`modelo que funcionou: ${model}`);
      break;
    } catch (e) {
      console.log(`falhou ${model}: ${e.message}`);
    }
  }
  if (working) break;
}
if (!working) {
  console.error('Nenhum modelo TTS funcionou com esta chave. Veja os erros acima.');
  process.exit(1);
}

for (const [i, text] of hebrew.entries()) {
  const wav = i === 0 ? working.first : await synth(working.model, working.shape, text);
  await writeFile(new URL(`../public/audio/bencao-${i + 1}.wav`, import.meta.url), wav);
  console.log(`ok: public/audio/bencao-${i + 1}.wav`);
}
