'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { getCharacterById, getCheerMessage } from '@/lib/characters';
import {
  INITIAL_PROGRESS,
  evaluateNewlyUnlockedBadges,
} from '@/lib/badges';
import { soundEngine } from '@/lib/soundEffects';
import {
  Badge,
  Character,
  Difficulty,
  GameMode,
  GameScreen,
  PlayerProgress,
} from '@/lib/types';
import CharacterSelectScreen from '@/components/CharacterSelectScreen';
import ModeDifficultyScreen from '@/components/ModeDifficultyScreen';
import TopHud from '@/components/TopHud';
import GameStage from '@/components/GameStage';
import TreasureChestModal from '@/components/TreasureChestModal';
import ConfettiBurst from '@/components/ConfettiBurst';

const STORAGE_KEY = 'sayi_macerasi_progress_v1';

const emptySubscribe = () => () => {};

function readStoredProgress(): PlayerProgress {
  if (typeof window === 'undefined') return INITIAL_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
      unlockedBadgeIds: Array.isArray(parsed.unlockedBadgeIds)
        ? parsed.unlockedBadgeIds
        : [],
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

let cachedProgress: PlayerProgress | null = null;
const listeners = new Set<() => void>();

function subscribeProgress(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getProgressSnapshot(): PlayerProgress {
  if (!cachedProgress) {
    cachedProgress = readStoredProgress();
  }
  return cachedProgress;
}

function getServerProgressSnapshot(): PlayerProgress {
  return INITIAL_PROGRESS;
}

function updateStoredProgress(
  updater: PlayerProgress | ((prev: PlayerProgress) => PlayerProgress)
) {
  const current = getProgressSnapshot();
  const next = typeof updater === 'function' ? updater(current) : updater;
  cachedProgress = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  }
  listeners.forEach((l) => l());
}

export default function HomePage() {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const progress = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getServerProgressSnapshot
  );

  const [manualScreen, setManualScreen] = useState<GameScreen | null>(null);
  const [mode, setMode] = useState<GameMode>('practice');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');

  const [mood, setMood] = useState<'idle' | 'cheering' | 'thinking' | 'oops'>(
    'idle'
  );
  const [customSpeech, setCustomSpeech] = useState<string | null>(null);
  const [chestOpen, setChestOpen] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);

  useEffect(() => {
    soundEngine.setEnabled(progress.soundEnabled);
  }, [progress.soundEnabled]);

  const selectedCharacter = getCharacterById(progress.selectedCharacterId);
  const screen: GameScreen =
    manualScreen ?? (selectedCharacter ? 'mode-select' : 'character-select');

  const speechText =
    customSpeech ??
    (selectedCharacter
      ? `Haydi ${selectedCharacter.name}, birlikte çözelim!`
      : 'Haydi maceraya başlayalım!');

  const handleToggleSound = useCallback(() => {
    updateStoredProgress((prev) => {
      const nextEnabled = !prev.soundEnabled;
      soundEngine.setEnabled(nextEnabled);
      if (nextEnabled) soundEngine.playPop();
      return { ...prev, soundEnabled: nextEnabled };
    });
  }, []);

  const handleSelectCharacter = useCallback((character: Character) => {
    soundEngine.playPop();
    updateStoredProgress((prev) => ({
      ...prev,
      selectedCharacterId: character.id,
    }));
    setMood('cheering');
    setCustomSpeech(`Harika seçim! Haydi oynayalım ${character.name}!`);
    setManualScreen('mode-select');
  }, []);

  const handleStartGame = useCallback(
    (chosenMode: GameMode, chosenDifficulty: Difficulty) => {
      soundEngine.playClick();
      setMode(chosenMode);
      setDifficulty(chosenDifficulty);
      setManualScreen('playing');
      if (selectedCharacter) {
        setMood('idle');
        setCustomSpeech(getCheerMessage(selectedCharacter.name, 'idle'));
      }
    },
    [selectedCharacter]
  );

  const handleSolveCorrect = useCallback(
    (
      starsEarned: number,
      gemsEarned: number,
      solvedMode: GameMode,
      solvedDifficulty: Difficulty
    ): Badge[] => {
      setConfettiKey((k) => k + 1);

      const nextStreak = progress.streak + 1;
      const nextBest = Math.max(progress.bestStreak, nextStreak);
      const updated: PlayerProgress = {
        ...progress,
        stars: progress.stars + starsEarned,
        gems: progress.gems + gemsEarned,
        streak: nextStreak,
        bestStreak: nextBest,
        totalSolved: progress.totalSolved + 1,
        storySolved:
          solvedMode === 'story' ? progress.storySolved + 1 : progress.storySolved,
        practiceSolved:
          solvedMode === 'practice'
            ? progress.practiceSolved + 1
            : progress.practiceSolved,
        hardSolved:
          solvedDifficulty === 'hard'
            ? progress.hardSolved + 1
            : progress.hardSolved,
      };

      const unlockedNow = evaluateNewlyUnlockedBadges(updated);
      if (unlockedNow.length > 0) {
        updated.unlockedBadgeIds = [
          ...updated.unlockedBadgeIds,
          ...unlockedNow.map((b) => b.id),
        ];
      }

      updateStoredProgress(updated);

      if (selectedCharacter) {
        const isStreak = nextStreak >= 3;
        setMood('cheering');
        setCustomSpeech(
          getCheerMessage(
            selectedCharacter.name,
            isStreak ? 'streak' : 'correct'
          )
        );
      }

      return unlockedNow;
    },
    [progress, selectedCharacter]
  );

  const handleSolveWrong = useCallback(() => {
    updateStoredProgress((prev) => ({
      ...prev,
      streak: 0,
    }));
    if (selectedCharacter) {
      setMood('oops');
      setCustomSpeech(getCheerMessage(selectedCharacter.name, 'wrong'));
    }
  }, [selectedCharacter]);

  const handleMoodUpdate = useCallback(
    (newMood: 'idle' | 'cheering' | 'thinking' | 'oops', speech: string) => {
      setMood(newMood);
      setCustomSpeech(speech);
    },
    []
  );

  const handleEquipTitle = useCallback((title: string) => {
    soundEngine.playPop();
    updateStoredProgress((prev) => ({
      ...prev,
      equippedTitle: title,
    }));
  }, []);

  const handleResetProgress = useCallback(() => {
    soundEngine.playClick();
    updateStoredProgress((prev) => ({
      ...INITIAL_PROGRESS,
      selectedCharacterId: prev.selectedCharacterId,
      soundEnabled: prev.soundEnabled,
    }));
    setChestOpen(false);
    if (selectedCharacter) {
      setCustomSpeech(`Tertemiz bir başlangıç ${selectedCharacter.name}!`);
    }
  }, [selectedCharacter]);

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F9FF]">
        <div className="font-display text-xl font-bold text-slate-500">
          Sayı Macerası Yükleniyor...
        </div>
      </div>
    );
  }

  if (screen === 'character-select' || !selectedCharacter) {
    return (
      <CharacterSelectScreen
        selectedCharacterId={progress.selectedCharacterId}
        soundEnabled={progress.soundEnabled}
        onToggleSound={handleToggleSound}
        onSelectCharacter={handleSelectCharacter}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ConfettiBurst triggerKey={confettiKey} />

      <TopHud
        character={selectedCharacter}
        mood={mood}
        speechText={speechText}
        progress={progress}
        onOpenChest={() => {
          soundEngine.playClick();
          setChestOpen(true);
        }}
        onToggleSound={handleToggleSound}
        onChangeCharacter={() => {
          soundEngine.playClick();
          setManualScreen('character-select');
        }}
      />

      <main className="flex-1">
        {screen === 'mode-select' && (
          <ModeDifficultyScreen
            character={selectedCharacter}
            initialMode={mode}
            initialDifficulty={difficulty}
            onStartGame={handleStartGame}
            onBackToCharacters={() => {
              soundEngine.playClick();
              setManualScreen('character-select');
            }}
          />
        )}

        {screen === 'playing' && (
          <GameStage
            character={selectedCharacter}
            mode={mode}
            difficulty={difficulty}
            streak={progress.streak}
            chestOpen={chestOpen}
            onSolveCorrect={handleSolveCorrect}
            onSolveWrong={handleSolveWrong}
            onMoodUpdate={handleMoodUpdate}
            onEquipTitle={handleEquipTitle}
            onChangeModeDifficulty={() => setManualScreen('mode-select')}
          />
        )}
      </main>

      <TreasureChestModal
        open={chestOpen}
        progress={progress}
        onClose={() => setChestOpen(false)}
        onEquipTitle={handleEquipTitle}
        onResetProgress={handleResetProgress}
      />
    </div>
  );
}
