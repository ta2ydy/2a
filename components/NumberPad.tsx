'use client';

import { CheckCircle2, Delete, RotateCcw } from 'lucide-react';

interface NumberPadProps {
  value: string;
  disabled: boolean;
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  onSubmit: () => void;
}

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export default function NumberPad({
  value,
  disabled,
  onDigit,
  onBackspace,
  onClear,
  onSubmit,
}: NumberPadProps) {
  return (
    <div className="bg-white rounded-3xl border-2 border-slate-200 p-4 sm:p-5 shadow-sm space-y-3">
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {DIGITS.map((d) => (
          <button
            key={d}
            type="button"
            disabled={disabled}
            onClick={() => onDigit(d)}
            className="h-14 sm:h-16 rounded-2xl bg-slate-50 hover:bg-sky-50 active:translate-y-0.5 text-slate-900 font-display text-2xl font-extrabold border-2 border-slate-200 border-b-4 hover:border-sky-300 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed tabular-nums focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            {d}
          </button>
        ))}

        <button
          type="button"
          disabled={disabled || value.length === 0}
          onClick={onClear}
          aria-label="Temizle"
          title="Temizle"
          className="h-14 sm:h-16 rounded-2xl bg-rose-50 hover:bg-rose-100 active:translate-y-0.5 text-rose-700 font-bold text-sm border-2 border-rose-200 border-b-4 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-300"
        >
          <RotateCcw className="w-5 h-5" />
          <span className="hidden sm:inline">Temizle</span>
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => onDigit('0')}
          className="h-14 sm:h-16 rounded-2xl bg-slate-50 hover:bg-sky-50 active:translate-y-0.5 text-slate-900 font-display text-2xl font-extrabold border-2 border-slate-200 border-b-4 hover:border-sky-300 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed tabular-nums focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
        >
          0
        </button>

        <button
          type="button"
          disabled={disabled || value.length === 0}
          onClick={onBackspace}
          aria-label="Sil"
          title="Sil"
          className="h-14 sm:h-16 rounded-2xl bg-amber-50 hover:bg-amber-100 active:translate-y-0.5 text-amber-800 font-bold text-sm border-2 border-amber-200 border-b-4 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
        >
          <Delete className="w-5 h-5" />
          <span className="hidden sm:inline">Sil</span>
        </button>
      </div>

      <button
        type="button"
        disabled={disabled || value.length === 0}
        onClick={onSubmit}
        className="w-full h-14 sm:h-16 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white font-display text-lg sm:text-xl font-extrabold border-b-4 border-emerald-700 shadow-md transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:border-slate-300 disabled:shadow-none disabled:cursor-not-allowed whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
      >
        <CheckCircle2 className="w-6 h-6" />
        <span>Kontrol Et</span>
      </button>
    </div>
  );
}
