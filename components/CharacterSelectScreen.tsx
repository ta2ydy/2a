'use client';

import { motion } from 'motion/react';
import { Check, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { CHARACTERS } from '@/lib/characters';
import { Character } from '@/lib/types';
import CharacterAvatar from './CharacterAvatar';

interface CharacterSelectScreenProps {
  selectedCharacterId: string | null;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectCharacter: (character: Character) => void;
}

export default function CharacterSelectScreen({
  selectedCharacterId,
  soundEnabled,
  onToggleSound,
  onSelectCharacter,
}: CharacterSelectScreenProps) {
  const boys = CHARACTERS.filter((c) => c.group === 'boy');
  const girls = CHARACTERS.filter((c) => c.group === 'girl');

  const renderGroup = (
    title: string,
    accentRing: string,
    accentBg: string,
    list: Character[]
  ) => (
    <section className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
          {title}
        </h2>
        <span className="text-sm font-medium text-slate-500 tabular-nums">
          {list.length} Karakter
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {list.map((char, idx) => {
          const isSelected = selectedCharacterId === char.id;
          return (
            <motion.button
              key={char.id}
              type="button"
              onClick={() => onSelectCharacter(char)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: idx * 0.025 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className={`group relative flex flex-col items-center p-4 rounded-2xl bg-white border-2 transition-all cursor-pointer text-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                isSelected
                  ? `${accentRing} border-b-4 shadow-md ${accentBg}`
                  : 'border-slate-200 border-b-4 hover:border-sky-300 hover:shadow-md'
              }`}
            >
              {isSelected && (
                <span className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500 text-white shadow-sm">
                  <Check className="w-3.5 h-3.5" strokeWidth={3} />
                </span>
              )}

              <div className="mb-3 transition-transform duration-200 group-hover:scale-105">
                <CharacterAvatar
                  character={char}
                  size="md"
                  mood={isSelected ? 'cheering' : 'idle'}
                />
              </div>

              <span className="font-display text-lg font-bold text-slate-900 leading-tight">
                {char.name}
              </span>
              <span className="mt-1 text-xs font-medium text-slate-500">
                {char.tagline}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="w-full bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-amber-400 text-amber-950 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-slate-900">
              Sayı Macerası
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Sesi Kapat' : 'Sesi Aç'}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-sky-600" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" />
            )}
            <span>{soundEnabled ? 'Ses Açık' : 'Ses Kapalı'}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
            Kahramanını Seç ve Maceraya Katıl!
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Birlikte toplama ve çıkarma bulmacalarını çözeceğimiz arkadaşını
            seç. Kazandığın her altın yıldızla yeni unvanların kilidini aç!
          </p>
        </div>

        <div className="space-y-10">
          {renderGroup(
            'Erkekler',
            'border-sky-500',
            'bg-sky-50/40',
            boys
          )}
          {renderGroup(
            'Kızlar',
            'border-rose-400',
            'bg-rose-50/40',
            girls
          )}
        </div>
      </main>
    </div>
  );
}
