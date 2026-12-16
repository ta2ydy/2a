'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  Play,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Character, Difficulty, GameMode } from '@/lib/types';
import CharacterAvatar from './CharacterAvatar';

interface ModeDifficultyScreenProps {
  character: Character;
  initialMode: GameMode;
  initialDifficulty: Difficulty;
  onStartGame: (mode: GameMode, difficulty: Difficulty) => void;
  onBackToCharacters: () => void;
}

const MODES: Array<{
  id: GameMode;
  title: string;
  subtitle: string;
  example: string;
  icon: typeof Calculator;
  accentBg: string;
  accentBorder: string;
  iconBg: string;
}> = [
  {
    id: 'practice',
    title: 'Hızlı Alıştırma',
    subtitle: 'Sayı blokları ve yıldızlarla eğlenceli toplama ve çıkarma işlemleri',
    example: 'Örnek: 36 + 27 = ?',
    icon: Calculator,
    accentBg: 'bg-sky-50/70',
    accentBorder: 'border-sky-500',
    iconBg: 'bg-sky-500 text-white',
  },
  {
    id: 'story',
    title: 'Macera Problemleri',
    subtitle: 'Senin ve arkadaşlarının başrolde olduğu günlük hayat hikâyeleri',
    example: 'Örnek: "24 bilyesi vardı, arkadaşı 15 tane daha verdi..."',
    icon: BookOpen,
    accentBg: 'bg-emerald-50/70',
    accentBorder: 'border-emerald-500',
    iconBg: 'bg-emerald-500 text-white',
  },
];

const DIFFICULTIES: Array<{
  id: Difficulty;
  title: string;
  levelNote: string;
  description: string;
  sample: string;
  rewardText: string;
  icon: typeof Sparkles;
  activeClass: string;
  badgeColor: string;
}> = [
  {
    id: 'easy',
    title: 'Kolay',
    levelNote: '2. Sınıf Düzeyi',
    description:
      'Eldesiz toplama, onluk bozmadan çıkarma ve tek adımlı sade problemler.',
    sample: '24 + 13 · 48 - 5',
    rewardText: '+1 Yıldız · +1 Elmas',
    icon: Sparkles,
    activeClass: 'border-emerald-500 bg-emerald-50/70',
    badgeColor: 'text-emerald-700',
  },
  {
    id: 'medium',
    title: 'Orta',
    levelNote: '3. Sınıf Düzeyi',
    description:
      'Eldeli toplama, onluk bozarak çıkarma ve iki basamaklı sayılarla problemler.',
    sample: '38 + 27 · 62 - 28',
    rewardText: '+2 Yıldız · +2 Elmas',
    icon: Zap,
    activeClass: 'border-amber-500 bg-amber-50/70',
    badgeColor: 'text-amber-700',
  },
  {
    id: 'hard',
    title: 'Zor',
    levelNote: '4. Sınıf Düzeyi',
    description:
      'İki adımlı işlemler, verilmeyen sayıyı bulma ve çoklu macera hikâyeleri.',
    sample: '45 + 18 - 12 · 34 + ? = 61',
    rewardText: '+3 Yıldız · +3 Elmas',
    icon: Shield,
    activeClass: 'border-rose-500 bg-rose-50/70',
    badgeColor: 'text-rose-700',
  },
];

export default function ModeDifficultyScreen({
  character,
  initialMode,
  initialDifficulty,
  onStartGame,
  onBackToCharacters,
}: ModeDifficultyScreenProps) {
  const [selectedMode, setSelectedMode] = useState<GameMode>(initialMode);
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<Difficulty>(initialDifficulty);

  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Greeting Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl border-2 border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-sm"
      >
        <div className="flex items-center gap-4 sm:gap-5">
          <CharacterAvatar character={character} size="md" mood="cheering" />
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 text-balance">
              Hoş Geldin {character.name}!
            </h1>
            <p className="mt-1 text-slate-600 text-sm sm:text-base">
              Bugün hangi maceraya atılmak istersin? Oyun modunu ve seviyeni seç!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onBackToCharacters}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Karakter Değiştir</span>
        </button>
      </motion.div>

      {/* Step 1: Game Mode */}
      <section className="space-y-3.5">
        <h2 className="font-display text-xl font-bold text-slate-900">
          1. Oyun Modunu Seç
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MODES.map((m) => {
            const Icon = m.icon;
            const active = selectedMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMode(m.id)}
                className={`text-left p-5 sm:p-6 rounded-2xl bg-white border-2 border-b-4 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                  active
                    ? `${m.accentBorder} ${m.accentBg} shadow-md`
                    : 'border-slate-200 hover:border-sky-300'
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl shrink-0 ${m.iconBg}`}
                  >
                    <Icon className="w-6 h-6" />
                  </span>
                  <div className="space-y-1.5">
                    <div className="font-display text-xl font-bold text-slate-900">
                      {m.title}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {m.subtitle}
                    </p>
                    <p className="text-xs font-semibold text-slate-500 pt-1 tabular-nums">
                      {m.example}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 2: Difficulty */}
      <section className="space-y-3.5">
        <h2 className="font-display text-xl font-bold text-slate-900">
          2. Zorluk Seviyesini Seç
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DIFFICULTIES.map((diff) => {
            const Icon = diff.icon;
            const active = selectedDifficulty === diff.id;
            return (
              <button
                key={diff.id}
                type="button"
                onClick={() => setSelectedDifficulty(diff.id)}
                className={`text-left p-5 rounded-2xl bg-white border-2 border-b-4 transition-all cursor-pointer flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                  active
                    ? `${diff.activeClass} shadow-md`
                    : 'border-slate-200 hover:border-sky-300'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl font-bold text-slate-900">
                      {diff.title}
                    </span>
                    <Icon className={`w-5 h-5 ${diff.badgeColor}`} />
                  </div>
                  <div className="text-xs font-semibold text-slate-500">
                    {diff.levelNote}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {diff.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/80 space-y-1">
                  <div className="text-xs font-semibold text-slate-500 tabular-nums">
                    {diff.sample}
                  </div>
                  <div className={`text-xs font-bold ${diff.badgeColor}`}>
                    {diff.rewardText}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Launch Button */}
      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={() => onStartGame(selectedMode, selectedDifficulty)}
          className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-2xl bg-sky-500 hover:bg-sky-600 active:translate-y-0.5 text-white font-display text-xl font-extrabold border-b-4 border-sky-700 shadow-lg transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
        >
          <Play className="w-6 h-6 fill-current" />
          <span>Maceraya Başla!</span>
        </button>
      </div>
    </div>
  );
}
