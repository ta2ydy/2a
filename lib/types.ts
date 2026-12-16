export type CharacterGroup = 'boy' | 'girl';

export interface CharacterAvatarTraits {
  skinTone: string;
  skinShadow: string;
  hairColor: string;
  hairStyle:
    | 'short-spiky'
    | 'curly-top'
    | 'side-part'
    | 'buzz-neat'
    | 'swept-front'
    | 'messy-fluffy'
    | 'cap-forward'
    | 'long-wavy'
    | 'twin-buns'
    | 'ponytail'
    | 'bob-bangs'
    | 'braids'
    | 'headband-straight'
    | 'curly-puff'
    | 'short-pixie';
  shirtColor: string;
  shirtAccent: string;
  backdropColor: string;
  eyeColor: string;
  accessory?: 'glasses' | 'freckles' | 'headband' | 'cap' | 'star-pin' | 'bow';
  glassesColor?: string;
}

export interface CharacterSuffixes {
  genitive: string; // Hamza'nın, Kaan'ın
  dative: string; // Hamza'ya, Kaan'a
  ablative: string; // Hamza'dan, Muhammet'ten
  accusative: string; // Hamza'yı, Kaan'ı
  instrumental: string; // Hamza'yla, Kaan'la
}

export interface Character {
  id: string;
  name: string;
  group: CharacterGroup;
  tagline: string;
  traits: CharacterAvatarTraits;
  suffixes: CharacterSuffixes;
}

export type GameMode = 'practice' | 'story';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type GameScreen = 'character-select' | 'mode-select' | 'playing';

export interface HintStep {
  title: string;
  explanation: string;
  tensA?: number;
  onesA?: number;
  tensB?: number;
  onesB?: number;
  operator?: '+' | '-';
}

export type ProblemFormat =
  | 'standard-2' // a + b = ? or a - b = ?
  | 'standard-3' // a + b - c = ?
  | 'missing-operand' // 34 + ? = 61 or ? + 25 = 72
  | 'story';

export interface MathProblem {
  id: string;
  mode: GameMode;
  difficulty: Difficulty;
  format: ProblemFormat;
  // For standard-2 or story 1-step
  operands: number[];
  operators: ('+' | '-')[];
  missingPosition?: 'result' | 'first' | 'second';
  equalsValue?: number; // used when missingPosition !== 'result'
  answer: number;
  equationDisplay: string;
  storyText?: string;
  storyThemeIcon?: 'marbles' | 'apples' | 'books' | 'stars' | 'stickers' | 'balloons' | 'shells' | 'cookies';
  hints: HintStep[];
  visualAidSeedA: number;
  visualAidSeedB: number;
  visualAidOperator: '+' | '-';
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'Star'
    | 'Gem'
    | 'Flame'
    | 'Compass'
    | 'Trophy'
    | 'Crown'
    | 'Rocket'
    | 'Sparkles';
  accentColor: string;
  rewardTitle: string;
  requirementText: string;
  checkUnlocked: (progress: PlayerProgress) => boolean;
}

export interface PlayerProgress {
  selectedCharacterId: string | null;
  stars: number;
  gems: number;
  streak: number;
  bestStreak: number;
  totalSolved: number;
  storySolved: number;
  practiceSolved: number;
  hardSolved: number;
  unlockedBadgeIds: string[];
  equippedTitle: string;
  soundEnabled: boolean;
}
