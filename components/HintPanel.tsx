'use client';

import { useState } from 'react';
import { ChevronRight, Lightbulb } from 'lucide-react';
import { HintStep } from '@/lib/types';
import { soundEngine } from '@/lib/soundEffects';

interface HintPanelProps {
  hints: HintStep[];
}

export default function HintPanel({ hints }: HintPanelProps) {
  const [revealedCount, setRevealedCount] = useState(1);

  const visibleHints = hints.slice(0, revealedCount);
  const hasMore = revealedCount < hints.length;

  return (
    <div className="bg-amber-50/90 rounded-2xl border-2 border-amber-300 p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-display font-bold text-amber-900">
          <Lightbulb className="w-5 h-5 text-amber-600 shrink-0" />
          <span>Adım Adım İpucu</span>
        </div>
        <span className="text-xs font-semibold text-amber-700 tabular-nums">
          {revealedCount} / {hints.length}
        </span>
      </div>

      <div className="space-y-2.5">
        {visibleHints.map((step, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl border border-amber-200 p-3 space-y-2"
          >
            <div className="font-display font-bold text-sm text-slate-900">
              {step.title}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {step.explanation}
            </p>

            {typeof step.tensA === 'number' &&
              typeof step.onesA === 'number' &&
              typeof step.tensB === 'number' &&
              typeof step.onesB === 'number' && (
                <div className="grid grid-cols-2 gap-2 pt-1 text-xs font-semibold">
                  <div className="rounded-lg bg-sky-50 border border-sky-200 px-2.5 py-1.5 text-sky-900 tabular-nums">
                    {step.tensA * 10} + {step.onesA}
                  </div>
                  <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-emerald-900 tabular-nums">
                    {step.tensB * 10} + {step.onesB}
                  </div>
                </div>
              )}
          </div>
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setRevealedCount((c) => Math.min(hints.length, c + 1));
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
        >
          <span>Sonraki İpucunu Gör</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
