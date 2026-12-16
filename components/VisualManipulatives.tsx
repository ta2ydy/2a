'use client';

import { useState } from 'react';
import { Boxes, Coins, RotateCcw, Star } from 'lucide-react';
import { soundEngine } from '@/lib/soundEffects';

interface VisualManipulativesProps {
  seedA: number;
  seedB: number;
  operator: '+' | '-';
  problemId: string;
}

export default function VisualManipulatives({
  seedA,
  seedB,
  operator,
}: VisualManipulativesProps) {
  const [aidTab, setAidTab] = useState<'blocks' | 'tokens'>('blocks');
  const [selectedBlockKeys, setSelectedBlockKeys] = useState<Set<string>>(
    () => new Set()
  );
  const [crossedKeys, setCrossedKeys] = useState<Set<string>>(() => new Set());
  const [tokenCount, setTokenCount] = useState<number>(Math.min(seedA, 30));
  const [litTokens, setLitTokens] = useState<Set<number>>(() => new Set());

  const tensA = Math.floor(seedA / 10);
  const onesA = seedA % 10;
  const tensB = Math.floor(seedB / 10);
  const onesB = seedB % 10;

  const toggleBlock = (key: string, value: number) => {
    soundEngine.playPop();
    if (operator === '-') {
      // In subtraction mode, clicking blocks lets kids cross out / mark what is subtracted or count remaining
      setCrossedKeys((prev) => {
        const next = new Set(prev);
        if (next.has(key)) next.delete(key);
        else next.add(key);
        return next;
      });
    } else {
      setSelectedBlockKeys((prev) => {
        const next = new Set(prev);
        if (next.has(key)) next.delete(key);
        else next.add(key);
        return next;
      });
    }
    void value;
  };

  // Calculate counted sum from selectedBlockKeys
  let countedSum = 0;
  selectedBlockKeys.forEach((k) => {
    countedSum += k.includes('-ten-') ? 10 : 1;
  });

  // Calculate remaining if crossing out from Group A
  let crossedValue = 0;
  crossedKeys.forEach((k) => {
    if (k.startsWith('a-')) {
      crossedValue += k.includes('-ten-') ? 10 : 1;
    }
  });

  const handleReset = () => {
    soundEngine.playClick();
    setSelectedBlockKeys(new Set());
    setCrossedKeys(new Set());
    setLitTokens(new Set());
  };

  const renderNumberBlocks = (
    prefix: 'a' | 'b',
    label: number,
    tens: number,
    ones: number,
    rodColor: string,
    cubeColor: string
  ) => (
    <div className="bg-slate-50 rounded-2xl border border-slate-200 p-3.5 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="font-display font-bold text-slate-800 text-base tabular-nums">
          {label}
        </span>
        <span className="text-xs font-medium text-slate-500">
          {tens} onluk · {ones} birlik
        </span>
      </div>

      <div className="flex flex-wrap items-end gap-2">
        {Array.from({ length: tens }).map((_, idx) => {
          const key = `${prefix}-ten-${idx}`;
          const isSelected = selectedBlockKeys.has(key);
          const isCrossed = crossedKeys.has(key);
          return (
            <button
              key={key}
              type="button"
              onClick={() => toggleBlock(key, 10)}
              title="10'luk Çubuk (Tıkla ve Say)"
              className={`relative flex flex-col justify-between w-6 h-16 p-0.5 rounded-md border-2 transition-all cursor-pointer ${
                isCrossed
                  ? 'opacity-35 border-rose-400 bg-rose-100 scale-95'
                  : isSelected
                  ? 'border-amber-500 bg-amber-400 -translate-y-1 shadow-md'
                  : `${rodColor} hover:-translate-y-0.5`
              }`}
            >
              {Array.from({ length: 5 }).map((__, seg) => (
                <span
                  key={seg}
                  className="w-full h-1.5 rounded-[2px] bg-white/45"
                />
              ))}
              <span className="sr-only">10</span>
            </button>
          );
        })}

        {Array.from({ length: ones }).map((_, idx) => {
          const key = `${prefix}-one-${idx}`;
          const isSelected = selectedBlockKeys.has(key);
          const isCrossed = crossedKeys.has(key);
          return (
            <button
              key={key}
              type="button"
              onClick={() => toggleBlock(key, 1)}
              title="1'lik Küp (Tıkla ve Say)"
              className={`w-6 h-6 rounded-md border-2 transition-all cursor-pointer ${
                isCrossed
                  ? 'opacity-35 border-rose-400 bg-rose-100 scale-90'
                  : isSelected
                  ? 'border-amber-500 bg-amber-400 -translate-y-1 shadow-md'
                  : `${cubeColor} hover:-translate-y-0.5`
              }`}
            >
              <span className="sr-only">1</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border-2 border-sky-200 p-4 space-y-3.5">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setAidTab('blocks');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              aidTab === 'blocks'
                ? 'bg-white text-sky-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Boxes className="w-4 h-4" />
            <span>Onluk & Birlik</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setAidTab('tokens');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              aidTab === 'tokens'
                ? 'bg-white text-amber-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Coins className="w-4 h-4" />
            <span>Sayma Yıldızları</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Temizle</span>
        </button>
      </div>

      {aidTab === 'blocks' ? (
        <div className="space-y-3">
          <p className="text-xs sm:text-sm text-slate-600">
            {operator === '+'
              ? 'Bloklara dokunarak say! Uzun çubuklar 10, küçük küpler 1 değerindedir.'
              : `Çıkarma yapmak için ${seedA} sayısının bloklarından ${seedB} kadarını dokunarak işaretle!`}
          </p>

          <div
            className={`grid gap-3 ${
              operator === '+' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {renderNumberBlocks(
              'a',
              seedA,
              tensA,
              onesA,
              'bg-sky-500 border-sky-700',
              'bg-sky-300 border-sky-500'
            )}
            {operator === '+' &&
              renderNumberBlocks(
                'b',
                seedB,
                tensB,
                onesB,
                'bg-emerald-500 border-emerald-700',
                'bg-emerald-300 border-emerald-500'
              )}
          </div>

          <div className="flex items-center justify-between pt-1 text-xs sm:text-sm font-semibold">
            {operator === '+' ? (
              <span className="text-sky-800 tabular-nums">
                İşaretlediğin Blok Toplamı: {countedSum}
              </span>
            ) : (
              <span className="text-rose-700 tabular-nums">
                Çıkarılan: {crossedValue} · Kalan:{' '}
                {Math.max(0, seedA - crossedValue)}
              </span>
            )}
            <span className="text-slate-500">
              {operator === '-' ? `Hedef çıkarılacak: ${seedB}` : ''}
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm text-slate-600">
              Yıldızlara tıklayarak tek tek sayabilirsin!
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTokenCount((c) => Math.max(5, c - 5));
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                -5 Yıldız
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTokenCount((c) => Math.min(50, c + 5));
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                +5 Yıldız
              </button>
            </div>
          </div>

          <div className="grid grid-cols-10 gap-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
            {Array.from({ length: tokenCount }).map((_, idx) => {
              const isLit = litTokens.has(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    soundEngine.playPop();
                    setLitTokens((prev) => {
                      const next = new Set(prev);
                      if (next.has(idx)) next.delete(idx);
                      else next.add(idx);
                      return next;
                    });
                  }}
                  className={`h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                    isLit
                      ? 'bg-amber-400 text-amber-950 scale-105 shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-300 hover:border-amber-300'
                  }`}
                >
                  <Star
                    className={`w-4 h-4 ${isLit ? 'fill-amber-900/20' : ''}`}
                  />
                </button>
              );
            })}
          </div>

          <div className="text-xs sm:text-sm font-semibold text-amber-800 tabular-nums">
            Sayılan Yıldız: {litTokens.size} / {tokenCount}
          </div>
        </div>
      )}
    </div>
  );
}
