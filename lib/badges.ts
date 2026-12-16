import { Badge, PlayerProgress } from './types';

export const BADGES: Badge[] = [
  {
    id: 'first-step',
    title: 'İlk Adım',
    description: 'İlk matematik sorunu başarıyla çözdün!',
    iconName: 'Sparkles',
    accentColor: '#0EA5E9',
    rewardTitle: 'Minik Kaşif',
    requirementText: '1 soru çöz',
    checkUnlocked: (p) => p.totalSolved >= 1,
  },
  {
    id: 'number-hunter',
    title: 'Sayı Avcısı',
    description: 'Tam 5 soruyu doğru yanıtladın!',
    iconName: 'Compass',
    accentColor: '#10B981',
    rewardTitle: 'Sayı Avcısı',
    requirementText: '5 soru çöz',
    checkUnlocked: (p) => p.totalSolved >= 5,
  },
  {
    id: 'streak-star',
    title: 'Seri Yıldızı',
    description: 'Üst üste 5 soruyu hatasız bildin!',
    iconName: 'Flame',
    accentColor: '#F59E0B',
    rewardTitle: 'Seri Yıldızı',
    requirementText: '5 seri yap',
    checkUnlocked: (p) => p.bestStreak >= 5,
  },
  {
    id: 'story-explorer',
    title: 'Masal Kahramanı',
    description: 'Macera Problemlerinde 5 hikâyeyi çözdün!',
    iconName: 'Rocket',
    accentColor: '#EC4899',
    rewardTitle: 'Problem Kaşifi',
    requirementText: '5 macera problemi çöz',
    checkUnlocked: (p) => p.storySolved >= 5,
  },
  {
    id: 'gem-collector',
    title: 'Elmas Toplayıcı',
    description: 'Hazine sandığında 20 elmas biriktirdin!',
    iconName: 'Gem',
    accentColor: '#06B6D4',
    rewardTitle: 'Elmas Toplayıcı',
    requirementText: '20 elmas biriktir',
    checkUnlocked: (p) => p.gems >= 20,
  },
  {
    id: 'operation-master',
    title: 'İşlem Ustası',
    description: 'Toplam 15 soruyu doğru çözdün!',
    iconName: 'Trophy',
    accentColor: '#F97316',
    rewardTitle: 'İşlem Ustası',
    requirementText: '15 soru çöz',
    checkUnlocked: (p) => p.totalSolved >= 15,
  },
  {
    id: 'hard-challenger',
    title: 'Zorluk Şampiyonu',
    description: 'Zor seviyede 5 soruyu başarıyla tamamladın!',
    iconName: 'Crown',
    accentColor: '#E11D48',
    rewardTitle: 'Zorluk Şampiyonu',
    requirementText: 'Zor seviyede 5 soru çöz',
    checkUnlocked: (p) => p.hardSolved >= 5,
  },
  {
    id: 'math-hero',
    title: 'Matematik Kahramanı',
    description: '30 altın yıldız toplayarak gerçek bir kahraman oldun!',
    iconName: 'Star',
    accentColor: '#EAB308',
    rewardTitle: 'Matematik Kahramanı',
    requirementText: '30 altın yıldız kazan',
    checkUnlocked: (p) => p.stars >= 30,
  },
];

export const INITIAL_PROGRESS: PlayerProgress = {
  selectedCharacterId: null,
  stars: 0,
  gems: 0,
  streak: 0,
  bestStreak: 0,
  totalSolved: 0,
  storySolved: 0,
  practiceSolved: 0,
  hardSolved: 0,
  unlockedBadgeIds: [],
  equippedTitle: 'Genç Maceracı',
  soundEnabled: true,
};

export function evaluateNewlyUnlockedBadges(
  progress: PlayerProgress
): Badge[] {
  return BADGES.filter(
    (badge) =>
      !progress.unlockedBadgeIds.includes(badge.id) &&
      badge.checkUnlocked(progress)
  );
}
