import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Volume2, Square } from 'lucide-react';
import Sheet from './Sheet';

const BLESSINGS = [
    {
      title: "1. Ao acender as velas",
      he: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל חֲנֻכָּה",
      tr: "Baruch atah Adonai, Eloheinu Melech ha'olam, asher kid'shanu b'mitzvotav v'tzivanu l'hadlik ner shel Chanukah.",
      pt: "Bendito és Tu, Adonai nosso Deus, Rei do Universo, que nos santificaste com Teus mandamentos e nos ordenaste acender a vela de Chanucá.",
    },
    {
      title: "2. Pelos milagres",
      he: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם שֶׁעָשָׂה נִסִּים לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה",
      tr: "Baruch atah Adonai, Eloheinu Melech ha'olam, she-asah nisim la-avoteinu bayamim hahem bazman hazeh.",
      pt: "Bendito és Tu, Adonai nosso Deus, Rei do Universo, que realizaste milagres para nossos antepassados, naqueles dias, nesta época.",
    },
    {
      title: "3. Shehecheyanu (Apenas na primeira noite)",
      he: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה",
      tr: "Baruch atah Adonai, Eloheinu Melech ha'olam, shehecheyanu v'kiy'manu v'higiyanu lazman hazeh.",
      pt: "Bendito és Tu, Adonai nosso Deus, Rei do Universo, que nos deste vida, nos mantiveste e nos permitiste chegar a esta época.",
    },
];

const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

// Áudios em hebraico gerados por scripts/gerar-audio.mjs (public/audio/bencao-N.wav).
const findHebrewVoice = () =>
  window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('he'));

const PrayerModal = ({ isOpen, onClose }) => {
  const [speaking, setSpeaking] = useState(null);
  const [fallback, setFallback] = useState(false);
  const audioRef = useRef(null);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (canSpeak) window.speechSynthesis.cancel();
    setSpeaking(null);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    return stop; // ao fechar (ou desmontar), interrompe a leitura
  }, [isOpen, stop]);

  // Voz do navegador: usada só se o arquivo de áudio em hebraico não existir.
  const speakWithBrowser = (b) => {
    if (!canSpeak) return setSpeaking(null);
    const voice = findHebrewVoice();
    const u = new SpeechSynthesisUtterance(voice ? b.he : b.tr);
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    } else {
      u.lang = 'en-US';
    }
    u.rate = 0.8;
    u.onend = u.onerror = () => setSpeaking(null);
    setFallback(!voice);
    setSpeaking(b.title);
    window.speechSynthesis.speak(u);
  };

  const speak = (b, index) => {
    if (speaking === b.title) return stop();
    stop();
    setFallback(false);
    setSpeaking(b.title);
    const audio = new Audio(`/audio/bencao-${index + 1}.wav`);
    audioRef.current = audio;
    audio.onended = () => setSpeaking(null);
    audio.onerror = () => {
      audioRef.current = null;
      speakWithBrowser(b);
    };
    audio.play().catch(() => audio.onerror());
  };

  return (
    <Sheet
      isOpen={isOpen}
      onClose={onClose}
      title="Bênçãos de Chanucá"
      footer={
        <button
          onClick={onClose}
          className="px-6 py-2.5 bg-ink text-paper font-semibold rounded-md hover:bg-arch-2 transition-colors"
        >
          Amém
        </button>
      }
    >
      {fallback && speaking && (
        <p className="mb-6 text-sm text-arch-2" role="status">
          Seu aparelho não tem voz em hebraico. Estamos lendo a transliteração.
        </p>
      )}
      <div className="space-y-8">
        {BLESSINGS.map((b, index) => (
          <section key={b.title} className="space-y-2">
            <h3 className="font-semibold text-arch-3">{b.title}</h3>
            <p lang="he" dir="rtl" className="font-display text-2xl md:text-3xl leading-relaxed">
              {b.he}
            </p>
            <p className="italic text-ink/80">{b.tr}</p>
            <p className="text-ink/80 max-w-prose">{b.pt}</p>
            {(
              <button
                onClick={() => speak(b, index)}
                aria-pressed={speaking === b.title}
                className="inline-flex items-center gap-2 py-2 text-arch-3 hover:text-ink underline underline-offset-4 transition-colors"
              >
                {speaking === b.title ? <Square size={16} /> : <Volume2 size={16} />}
                {speaking === b.title ? 'Parar' : 'Ouvir esta bênção'}
              </button>
            )}
          </section>
        ))}
      </div>
    </Sheet>
  );
};

export default PrayerModal;
