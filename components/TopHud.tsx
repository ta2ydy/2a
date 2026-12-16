'use client';

import { motion, AnimatePresence } from 'motion/react';
import {
  Flame,
  Gem,
  Star,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Character, PlayerProgress } from '@/lib/types';
import { BADGES } from '@/lib/badges';
import CharacterAvatar from './CharacterAvatar';

interface TopHudProps {
  character: Character;
  mood: 'idle' | 'cheering' | 'thinking' | 'oops';
  speechText: string;
  progress: PlayerProgress;
  onOpenChest: () => void;
  onToggleSound: () => void;
  onChangeCharacter: () => void;
}

export default function TopHud({
  character,
  mood,
  speechText,
  progress,
  onOpenChest,
  onToggleSound,
  onChangeCharacter,
}: TopHudProps) {
  const streakMultiplier =
    progress.streak >= 6 ? 3 : progress.streak >= 3 ? 2 : 1;

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Character Avatar + Speech Bubble */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative shrink-0">
            <CharacterAvatar character={character} size="sm" mood={mood} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display text-base sm:text-lg font-extrabold text-slate-900 whitespace-nowrap">
                {character.name}
              </span>
              <span className="text-xs font-semibold text-sky-700 truncate max-w-[140px]">
                · {progress.equippedTitle}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={speechText}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="mt-0.5 inline-block bg-sky-50 border border-sky-200 rounded-xl px-2.5 py-1 text-xs sm:text-sm font-semibold text-sky-900 max-w-[260px] sm:max-w-xs truncate"
                title={speechText}
              >
                {speechText}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Center/Right: Reward Counters & Actions */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {/* Stars */}
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900"
            title="Altın Yıldızlar"
          >
            <Star className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
            <span className="font-display font-bold text-sm sm:text-base tabular-nums">
              {progress.stars}
            </span>
          </div>

          {/* Gems */}
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-900"
            title="Elmaslar"
          >
            <Gem className="w-4 h-4 text-cyan-600 shrink-0" />
            <span className="font-display font-bold text-sm sm:text-base tabular-nums">
              {progress.gems}
            </span>
          </div>

          {/* Streak */}
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-900"
            title="Seri Sayacı"
          >
            <Flame className="w-4 h-4 text-orange-500 fill-orange-400 shrink-0" />
            <span className="font-display font-bold text-sm sm:text-base tabular-nums">
              {progress.streak}
            </span>
            {streakMultiplier > 1 && (
              <span className="text-xs font-extrabold text-orange-600 tabular-nums">
                ×{streakMultiplier}
              </span>
            )}
          </div>

          {/* Treasure Chest Button */}
          <button
            type="button"
            onClick={onOpenChest}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-bold text-xs sm:text-sm border-b-2 border-amber-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Trophy className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Hazine Sandığı</span>
            <span className="tabular-nums">
              ({progress.unlockedBadgeIds.length}/{BADGES.length})
            </span>
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={progress.soundEnabled ? 'Sesi Kapat' : 'Sesi Aç'}
            title={progress.soundEnabled ? 'Sesi Kapat' : 'Sesi Aç'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {progress.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-sky-600" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {/* Switch Character */}
          <button
            type="button"
            onClick={onChangeCharacter}
            aria-label="Karakter Değiştir"
            title="Karakter Değiştir"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Users className="w-4 h-4 shrink-0" />
            <span className="hidden md:inline">Karakter</span>
          </button>
        </div>
      </div>
    </header>
  );
}
