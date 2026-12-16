'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Apple,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Boxes,
  CircleDot,
  Cookie,
  Eye,
  EyeOff,
  Gem,
  Lightbulb,
  PartyPopper,
  Shell,
  Sparkles,
  Star,
  Sticker,
  Trophy,
} from 'lucide-react';
import {
  Badge,
  Character,
  Difficulty,
  GameMode,
  MathProblem,
} from '@/lib/types';
import { generateProblem } from '@/lib/problemGenerator';
import { soundEngine } from '@/lib/soundEffects';
import VisualManipulatives from './VisualManipulatives';
import HintPanel from './HintPanel';
import NumberPad from './NumberPad';

interface GameStageProps {
  character: Character;
  mode: GameMode;
  difficulty: Difficulty;
  streak: number;
  chestOpen: boolean;
  onSolveCorrect: (
    starsEarned: number,
    gemsEarned: number,
    mode: GameMode,
    difficulty: Difficulty
  ) => Badge[];
  onSolveWrong: () => void;
  onMoodUpdate: (
    mood: 'idle' | 'cheering' | 'thinking' | 'oops',
    speech: string
  ) => void;
  onEquipTitle: (title: string) => void;
  onChangeModeDifficulty: () => void;
}

const MODE_LABELS: Record<GameMode, string> = {
  practice: 'Hızlı Alıştırma',
  story: 'Macera Problemleri',
};

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Kolay',
  medium: 'Orta',
  hard: 'Zor',
};

function renderStoryThemeIcon(theme?: MathProblem['storyThemeIcon']) {
  const cls = 'w-6 h-6 text-emerald-700';
  switch (theme) {
    case 'apples':
      return <Apple className={cls} />;
    case 'books':
      return <BookOpen className={cls} />;
    case 'cookies':
      return <Cookie className={cls} />;
    case 'shells':
      return <Shell className={cls} />;
    case 'stickers':
      return <Sticker className={cls} />;
    case 'stars':
      return <Star className={cls} />;
    case 'balloons':
      return <PartyPopper className={cls} />;
    case 'marbles':
    default:
      return <CircleDot className={cls} />;
  }
}

export default function GameStage({
  character,
  mode,
  difficulty,
  streak,
  chestOpen,
  onSolveCorrect,
  onSolveWrong,
  onMoodUpdate,
  onEquipTitle,
  onChangeModeDifficulty,
}: GameStageProps) {
  const [problem, setProblem] = useState<MathProblem>(() =>
    generateProblem(mode, difficulty, character)
  );
  const [inputValue, setInputValue] = useState('');
  const [status, setStatus] = useState<'answering' | 'correct' | 'wrong'>(
    'answering'
  );
  const [showHints, setShowHints] = useState(false);
  const [showVisuals, setShowVisuals] = useState(false);
  const [showStoryEquation, setShowStoryEquation] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);
  const [lastEarned, setLastEarned] = useState<{
    stars: number;
    gems: number;
  } | null>(null);
  const [newlyUnlocked, setNewlyUnlocked] = useState<Badge[]>([]);

  const loadNextProblem = useCallback(() => {
    soundEngine.playClick();
    const next = generateProblem(mode, difficulty, character);
    setProblem(next);
    setInputValue('');
    setStatus('answering');
    setShowHints(false);
    setShowVisuals(false);
    setShowStoryEquation(false);
    setLastEarned(null);
    setNewlyUnlocked([]);
    onMoodUpdate('idle', `Haydi ${character.name}, yeni soru geldi!`);
  }, [mode, difficulty, character, onMoodUpdate]);

  const handleDigit = useCallback(
    (digit: string) => {
      if (status === 'correct') return;
      soundEngine.playPop();
      if (status === 'wrong') {
        setStatus('answering');
      }
      setInputValue((prev) => {
        if (prev.length >= 2) return prev;
        if (prev === '0') return digit;
        return prev + digit;
      });
    },
    [status]
  );

  const handleBackspace = useCallback(() => {
    if (status === 'correct') return;
    soundEngine.playClick();
    if (status === 'wrong') {
      setStatus('answering');
    }
    setInputValue((prev) => prev.slice(0, -1));
  }, [status]);

  const handleClear = useCallback(() => {
    if (status === 'correct') return;
    soundEngine.playClick();
    if (status === 'wrong') {
      setStatus('answering');
    }
    setInputValue('');
  }, [status]);

  const handleSubmit = useCallback(() => {
    if (status === 'correct' || inputValue.length === 0) return;

    const numericGuess = Number.parseInt(inputValue, 10);
    if (numericGuess === problem.answer) {
      soundEngine.playCorrect();
      setStatus('correct');
      setSessionCount((c) => c + 1);

      const baseStars =
        difficulty === 'hard' ? 3 : difficulty === 'medium' ? 2 : 1;
      const nextStreak = streak + 1;
      const multiplier = nextStreak >= 6 ? 3 : nextStreak >= 3 ? 2 : 1;
      const starsEarned = baseStars * multiplier;
      const gemsEarned =
        baseStars + (nextStreak >= 3 ? 1 : 0) + (showHints ? 0 : 1);

      setLastEarned({ stars: starsEarned, gems: gemsEarned });
      const unlocked = onSolveCorrect(
        starsEarned,
        gemsEarned,
        mode,
        difficulty
      );
      if (unlocked.length > 0) {
        setNewlyUnlocked(unlocked);
        setTimeout(() => soundEngine.playFanfare(), 280);
      }
    } else {
      soundEngine.playWrong();
      setStatus('wrong');
      onSolveWrong();
      setInputValue('');
    }
  }, [
    status,
    inputValue,
    problem.answer,
    difficulty,
    streak,
    showHints,
    onSolveCorrect,
    mode,
    onSolveWrong,
  ]);

  // Keyboard support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (chestOpen) return;

      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Escape' || e.key === 'Delete') {
        e.preventDefault();
        handleClear();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (status === 'correct') {
          loadNextProblem();
        } else {
          handleSubmit();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    chestOpen,
    status,
    handleDigit,
    handleBackspace,
    handleClear,
    handleSubmit,
    loadNextProblem,
  ]);

  const renderEquationWithSlot = () => {
    if (problem.format === 'missing-operand') {
      const [first, second] = problem.operands;
      const op = problem.operators[0];
      const eq = problem.equalsValue ?? 0;
      const typed =
        status === 'correct'
          ? String(problem.answer)
          : inputValue || '?';

      const slotBox = (
        <span
          className={`inline-flex items-center justify-center min-w-[74px] h-14 px-3 rounded-2xl border-2 font-display text-3xl sm:text-4xl font-extrabold tabular-nums transition-colors ${
            status === 'correct'
              ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
              : status === 'wrong'
              ? 'bg-rose-50 border-rose-400 text-rose-700'
              : 'bg-sky-50 border-sky-400 text-sky-900'
          }`}
        >
          {typed}
        </span>
      );

      return (
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tabular-nums">
          {problem.missingPosition === 'first' ? (
            slotBox
          ) : (
            <span>{first}</span>
          )}
          <span className="text-sky-600">{op}</span>
          {problem.missingPosition === 'second' ? (
            slotBox
          ) : (
            <span>{second}</span>
          )}
          <span className="text-slate-400">=</span>
          <span>{eq}</span>
        </div>
      );
    }

    // Standard 2-operand, 3-operand, or story answer box
    const displayValue =
      status === 'correct' ? String(problem.answer) : inputValue || '?';

    return (
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tabular-nums">
        {problem.operands.map((num, idx) => (
          <span key={idx} className="inline-flex items-center gap-3 sm:gap-4">
            <span>{num}</span>
            {idx < problem.operators.length && (
              <span className="text-sky-600">{problem.operators[idx]}</span>
            )}
          </span>
        ))}
        <span className="text-slate-400">=</span>
        <span
          className={`inline-flex items-center justify-center min-w-[82px] h-16 px-4 rounded-2xl border-2 transition-colors ${
            status === 'correct'
              ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
              : status === 'wrong'
              ? 'bg-rose-50 border-rose-400 text-rose-700'
              : 'bg-sky-50 border-sky-400 text-sky-900'
          }`}
        >
          {displayValue}
        </span>
      </div>
    );
  };

  return (
    <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-5">
      {/* Sub-header Bar: Mode + Difficulty + Switch Button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
          <span className="text-slate-900 font-bold">
            {MODE_LABELS[mode]}
          </span>
          <span aria-hidden="true">·</span>
          <span>{DIFFICULTY_LABELS[difficulty]} Seviye</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Bu oturumda {sessionCount} soru</span>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onChangeModeDifficulty();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Mod ve Seviye Değiştir</span>
        </button>
      </div>

      {/* Main 2-Zone Gameplay Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Question Card + Helpers */}
        <div className="lg:col-span-7 space-y-4">
          <motion.div
            key={problem.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className={`bg-white rounded-3xl border-2 p-5 sm:p-8 shadow-sm space-y-6 ${
              status === 'correct'
                ? 'border-emerald-400 animate-pop-bounce'
                : status === 'wrong'
                ? 'border-rose-300 animate-gentle-shake'
                : 'border-slate-200'
            }`}
          >
            {mode === 'story' && problem.storyText ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center shrink-0">
                    {renderStoryThemeIcon(problem.storyThemeIcon)}
                  </span>
                  <p className="text-lg sm:text-xl font-semibold text-slate-800 leading-relaxed">
                    {problem.storyText}
                  </p>
                </div>

                {/* Optional Equation Peek for Story Mode */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setShowStoryEquation((v) => !v);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
                  >
                    {showStoryEquation ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                    <span>
                      {showStoryEquation ? 'İşlemi Gizle' : 'İşlemi Göster'}
                    </span>
                  </button>

                  {showStoryEquation && (
                    <span className="font-display font-bold text-base sm:text-lg text-slate-700 tabular-nums">
                      {problem.equationDisplay}
                    </span>
                  )}
                </div>

                {/* Answer Input Display for Story Mode */}
                <div className="flex items-center justify-center pt-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-slate-500">
                      Cevabın:
                    </span>
                    <div
                      className={`inline-flex items-center justify-center min-w-[96px] h-16 px-5 rounded-2xl border-2 font-display text-4xl font-extrabold tabular-nums transition-colors ${
                        status === 'correct'
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                          : status === 'wrong'
                          ? 'bg-rose-50 border-rose-400 text-rose-700'
                          : 'bg-sky-50 border-sky-400 text-sky-900'
                      }`}
                    >
                      {status === 'correct'
                        ? problem.answer
                        : inputValue || '?'}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-4 sm:py-6 flex flex-col items-center justify-center space-y-3">
                <span className="text-xs sm:text-sm font-semibold text-slate-500">
                  {problem.format === 'missing-operand'
                    ? 'Soru işaretinin yerine hangi sayı gelmeli?'
                    : 'İşlemin sonucunu bul ve yaz:'}
                </span>
                {renderEquationWithSlot()}
              </div>
            )}

            {/* Feedback & Next Question Area */}
            <AnimatePresence mode="wait">
              {status === 'wrong' && (
                <motion.div
                  key="wrong-banner"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-center text-sm font-semibold text-rose-800"
                >
                  Tam olmadı ama çok yaklaştın! Tekrar dene ya da{' '}
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setShowHints(true);
                    }}
                    className="underline font-bold cursor-pointer"
                  >
                    İpucu Al
                  </button>{' '}
                  butonuna tıkla.
                </motion.div>
              )}

              {status === 'correct' && (
                <motion.div
                  key="correct-banner"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="font-display text-lg sm:text-xl font-extrabold text-emerald-900 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-emerald-600" />
                        <span>Tebrikler {character.name}! Doğru Cevap!</span>
                      </div>
                      {lastEarned && (
                        <div className="flex items-center gap-3 text-sm font-bold text-emerald-800 tabular-nums">
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                            +{lastEarned.stars} Altın Yıldız
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Gem className="w-4 h-4 text-cyan-600" />+
                            {lastEarned.gems} Elmas
                          </span>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={loadNextProblem}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-base border-b-4 border-emerald-800 transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>Sonraki Soru</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>

                  {newlyUnlocked.length > 0 && (
                    <div className="pt-2 border-t border-emerald-200 space-y-2">
                      {newlyUnlocked.map((badge) => (
                        <div
                          key={badge.id}
                          className="bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2 text-sm font-bold text-amber-950">
                            <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>
                              Yeni Rozet Açıldı: {badge.title} (
                              {badge.rewardTitle})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onEquipTitle(badge.rewardTitle)}
                            className="px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-500 text-amber-950 text-xs font-extrabold cursor-pointer"
                          >
                            Unvanı Kullan
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Helper Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  const next = !showHints;
                  setShowHints(next);
                  if (next) {
                    onMoodUpdate(
                      'thinking',
                      `İpucuna birlikte bakalım ${character.name}!`
                    );
                  }
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-colors cursor-pointer whitespace-nowrap ${
                  showHints
                    ? 'bg-amber-400 border-amber-500 text-amber-950'
                    : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-900'
                }`}
              >
                <Lightbulb className="w-4 h-4" />
                <span>{showHints ? 'İpucunu Gizle' : 'İpucu Al'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowVisuals((v) => !v);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-colors cursor-pointer whitespace-nowrap ${
                  showVisuals
                    ? 'bg-sky-500 border-sky-600 text-white'
                    : 'bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-900'
                }`}
              >
                <Boxes className="w-4 h-4" />
                <span>
                  {showVisuals ? 'Blokları Gizle' : 'Sayı Blokları ile Say'}
                </span>
              </button>
            </div>
          </motion.div>

          {/* Expandable Hint Panel */}
          {showHints && <HintPanel key={`hint-${problem.id}`} hints={problem.hints} />}

          {/* Expandable Visual Manipulatives */}
          {showVisuals && (
            <VisualManipulatives
              key={`vis-${problem.id}`}
              problemId={problem.id}
              seedA={problem.visualAidSeedA}
              seedB={problem.visualAidSeedB}
              operator={problem.visualAidOperator}
            />
          )}
        </div>

        {/* Right Zone: Tactile NumberPad & Info */}
        <div className="lg:col-span-5 space-y-4">
          <NumberPad
            value={inputValue}
            disabled={status === 'correct'}
            onDigit={handleDigit}
            onBackspace={handleBackspace}
            onClear={handleClear}
            onSubmit={handleSubmit}
          />

          <div className="bg-white/80 rounded-2xl border border-slate-200 p-4 text-xs sm:text-sm text-slate-600 space-y-1.5">
            <div className="font-bold text-slate-800">Hızlı İpuçları</div>
            <p>
              Bilgisayar klavyendeki rakamları,{' '}
              <span className="font-semibold text-slate-800">Enter</span>{' '}
              (Kontrol Et / Sonraki) ve{' '}
              <span className="font-semibold text-slate-800">Backspace</span>{' '}
              tuşlarını da kullanabilirsin.
            </p>
            <p className="text-sky-700 font-semibold">
              Üst üste 3 doğru yanıtta ×2, 6 doğru yanıtta ×3 Yıldız çarpanı
              kazanırsın!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
