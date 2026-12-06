import React, { useState, useEffect, useRef } from 'react';
import Candle from './Candle';
import Shamash from './Shamash';
import PrayerModal from './PrayerModal';
import ChanukahFactsModal from './ChanukahFactsModal';
import { getChanukahDay, getDaysUntilChanukah, hasChanukahEnded, CHANUKAH_DAYS } from '../utils/chanukahDate';
import { BookOpen, Sparkles, Flame as FlameIcon, RotateCcw } from 'lucide-react';
import { fetchChanukahContent } from '../utils/gemini';

const ORDINAL = ['', '1ª', '2ª', '3ª', '4ª', '5ª', '6ª', '7ª', '8ª'];

const textButton =
  'inline-flex items-center gap-2 py-2 text-paper-dim hover:text-paper underline underline-offset-4 decoration-arch-4 hover:decoration-flame-middle transition-colors';

const Hanukia = () => {
  const [currentDay, setCurrentDay] = useState(0);
  const [daysUntil, setDaysUntil] = useState(0);
  const [ended, setEnded] = useState(false);
  const [litCandles, setLitCandles] = useState(Array(8).fill(false));
  const [isPrayerModalOpen, setIsPrayerModalOpen] = useState(false);

  const [isFactsModalOpen, setIsFactsModalOpen] = useState(false);
  const [factsContent, setFactsContent] = useState({ title: '', content: '' });
  const [isLoadingFacts, setIsLoadingFacts] = useState(false);

  const candleRefs = useRef([]);

  useEffect(() => {
    const day = getChanukahDay();
    setCurrentDay(day);
    setEnded(hasChanukahEnded());
    if (day === 0) setDaysUntil(getDaysUntilChanukah());

    const saved = localStorage.getItem('hanukia-state');
    if (saved) {
      try {
        setLitCandles(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved state', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('hanukia-state', JSON.stringify(litCandles));
  }, [litCandles]);

  const handleReset = () => {
    setLitCandles(Array(8).fill(false));
    localStorage.removeItem('hanukia-state');
  };

  const lightCandle = (index) => {
    setLitCandles((prev) => {
      const next = [...prev];
      next[index] = true;
      return next;
    });
  };

  // Tradição: acende-se a vela mais nova (mais à esquerda) primeiro.
  const nextToLight = () => {
    for (let i = currentDay - 1; i >= 0; i--) if (!litCandles[i]) return i;
    return -1;
  };

  const handleLightNext = () => {
    const i = nextToLight();
    if (i >= 0) lightCandle(i);
  };

  const handleDrag = (info) => {
    if (currentDay === 0) return;
    candleRefs.current.forEach((ref, index) => {
      if (!ref || index >= currentDay || litCandles[index]) return;
      const rect = ref.getBoundingClientRect();
      if (
        info.point.x >= rect.left &&
        info.point.x <= rect.right &&
        info.point.y >= rect.top - 50 &&
        info.point.y <= rect.bottom
      ) {
        lightCandle(index);
      }
    });
  };

  const handleOpenFacts = async () => {
    setIsFactsModalOpen(true);
    setIsLoadingFacts(true);
    setFactsContent({ title: '', content: '' });
    const data = await fetchChanukahContent();
    setFactsContent(data);
    setIsLoadingFacts(false);
  };

  // Vela 1 (primeira noite) fica à direita; a 8 à esquerda.
  const candleIndices = [7, 6, 5, 4, 3, 2, 1, 0];
  const litCount = litCandles.filter(Boolean).length;
  const allLit = currentDay > 0 && nextToLight() === -1;

  const renderCandle = (index) => (
    <div key={index} className="flex flex-col items-center">
      <Candle
        ref={(el) => (candleRefs.current[index] = el)}
        lit={litCandles[index]}
        disabled={index >= currentDay}
      />
      <div className="mt-3 w-full text-center leading-tight">
        <div className="font-display font-bold text-ink text-sm md:text-base">{index + 1}</div>
        <div className="hidden md:block text-[11px] text-arch-2">
          {CHANUKAH_DAYS[index].date.split(' ').slice(0, 2).join(' ')}
        </div>
      </div>
    </div>
  );

  let status;
  if (currentDay === 0) {
    status = (
      <>
        Faltam <strong className="font-semibold text-paper">{daysUntil} {daysUntil === 1 ? 'dia' : 'dias'}</strong> para a primeira vela
      </>
    );
  } else if (ended) {
    status = 'Chanucá terminou. Até o ano que vem!';
  } else {
    status = (
      <>
        <strong className="font-semibold text-paper">{ORDINAL[currentDay]} noite</strong>
        {' · '}
        {currentDay === 1 ? 'uma vela' : `${currentDay} velas`} para acender
      </>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-5 md:px-8 py-8 md:py-12">
      <PrayerModal isOpen={isPrayerModalOpen} onClose={() => setIsPrayerModalOpen(false)} />
      <ChanukahFactsModal
        isOpen={isFactsModalOpen}
        onClose={() => setIsFactsModalOpen(false)}
        title={factsContent.title}
        content={factsContent.content}
        isLoading={isLoadingFacts}
      />

      <header className="max-w-xl">
        <h1 className="font-display font-black text-5xl md:text-7xl leading-[0.95] text-balance">
          Chanucá Sameach
        </h1>
        <p className="mt-4 text-lg text-paper-dim">{status}</p>
      </header>

      {/* Janela de papel recortado */}
      <div className="relative mt-8 md:mt-12 mx-auto w-full max-w-3xl h-[27rem] md:h-[32rem]">
        {/* Arcos em camadas */}
        {[
          { w: '100%', h: '100%', c: 'bg-arch-1' },
          { w: '88%', h: '94%', c: 'bg-arch-2' },
          { w: '74%', h: '88%', c: 'bg-arch-3' },
        ].map((a, i) => (
          <div
            key={i}
            aria-hidden="true"
            className={`absolute bottom-0 left-1/2 -translate-x-1/2 rounded-t-[999px] ${a.c}`}
            style={{
              width: a.w,
              height: a.h,
              boxShadow: '0 -10px 28px -6px rgba(5, 8, 30, 0.55), inset 0 2px 0 rgba(255, 255, 255, 0.07)',
            }}
          />
        ))}

        {/* Luz das velas: cresce com o número de chamas acesas */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/4 pointer-events-none transition-opacity duration-1000"
          style={{
            opacity: litCount === 0 ? 0 : 0.35 + litCount * 0.08,
            background: 'radial-gradient(ellipse 60% 70% at 50% 85%, rgba(255, 181, 46, 0.35), transparent 70%)',
          }}
        />

        <div
          aria-hidden="true"
          lang="he"
          dir="rtl"
          className="absolute top-[11%] inset-x-0 text-center font-display font-black text-6xl md:text-8xl text-arch-4/70 select-none"
        >
          חנוכה
        </div>

        {/* Hanukiá */}
        <div className="absolute inset-x-0 bottom-0 px-[8%] pb-6">
          <div className="grid grid-cols-9 items-end gap-1 md:gap-2">
            {candleIndices.slice(0, 4).map(renderCandle)}

            {/* Shamash, mais alto, em seu próprio pedestal */}
            <div className="flex flex-col items-center -mt-16">
              <Shamash onDrag={handleDrag} onActivate={handleLightNext} isLit={currentDay > 0} />
              <div className="w-1.5 h-9 bg-paper" />
            </div>

            {candleIndices.slice(4).map(renderCandle)}
          </div>
        </div>

        {/* Barra, haste e pé da hanukiá */}
        <div className="absolute inset-x-0 bottom-0 px-[8%] pb-6 pointer-events-none" aria-hidden="true">
          <div
            className="absolute left-[8%] right-[8%] bottom-[3.75rem] md:bottom-[4.5rem] h-0 border-t-[6px] border-paper rounded-full"
            style={{ filter: 'drop-shadow(0 4px 4px rgba(5, 8, 30, 0.5))' }}
          />
        </div>
      </div>

      <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-x-8 gap-y-2">
        <button
          onClick={handleLightNext}
          disabled={currentDay === 0 || allLit}
          className="inline-flex items-center gap-2 px-5 py-3 bg-flame-middle text-ink font-semibold rounded-md hover:bg-flame-inner transition-colors disabled:bg-arch-2 disabled:text-paper-dim disabled:cursor-not-allowed"
        >
          <FlameIcon size={18} />
          {allLit ? 'Todas as velas acesas' : 'Acender a próxima vela'}
        </button>
        <button onClick={() => setIsPrayerModalOpen(true)} className={textButton}>
          <BookOpen size={16} />
          Ver orações
        </button>
        <button onClick={handleOpenFacts} className={textButton}>
          <Sparkles size={16} />
          Curiosidades
        </button>
        {currentDay > 0 && litCount > 0 && (
          <button onClick={handleReset} className={textButton}>
            <RotateCcw size={16} />
            Reiniciar velas
          </button>
        )}
      </div>

      <p className="mt-8 max-w-prose text-paper-dim">
        Arraste o Shamash, a vela mais alta, até as outras para acendê-las. As velas entram da direita
        para a esquerda e acendem-se da esquerda para a direita, começando pela mais nova. Só as velas da noite de hoje, ou de
        noites anteriores, acendem.
      </p>
    </div>
  );
};

export default Hanukia;
