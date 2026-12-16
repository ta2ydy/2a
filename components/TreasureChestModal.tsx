'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  Compass,
  Crown,
  Flame,
  Gem,
  Lock,
  Rocket,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import { BADGES } from '@/lib/badges';
import { Badge, PlayerProgress } from '@/lib/types';

interface TreasureChestModalProps {
  open: boolean;
  progress: PlayerProgress;
  onClose: () => void;
  onEquipTitle: (title: string) => void;
  onResetProgress: () => void;
}

function renderBadgeIcon(name: Badge['iconName'], color: string, unlocked: boolean) {
  const props = {
    className: 'w-6 h-6',
    style: { color: unlocked ? color : '#94A3B8' },
  };
  switch (name) {
    case 'Star':
      return <Star {...props} />;
    case 'Gem':
      return <Gem {...props} />;
    case 'Flame':
      return <Flame {...props} />;
    case 'Compass':
      return <Compass {...props} />;
    case 'Trophy':
      return <Trophy {...props} />;
    case 'Crown':
      return <Crown {...props} />;
    case 'Rocket':
      return <Rocket {...props} />;
    case 'Sparkles':
    default:
      return <Sparkles {...props} />;
  }
}

export default function TreasureChestModal({
  open,
  progress,
  onClose,
  onEquipTitle,
  onResetProgress,
}: TreasureChestModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chest-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-3xl max-h-[88vh] bg-white rounded-3xl border-2 border-slate-200 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-amber-50/70">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-amber-400 text-amber-950 shadow-sm">
                  <Trophy className="w-5 h-5" />
                </span>
                <div>
                  <h2
                    id="chest-title"
                    className="font-display text-xl sm:text-2xl font-extrabold text-slate-900"
                  >
                    Hazine Sandığı ve Rozetler
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 tabular-nums">
                    {progress.unlockedBadgeIds.length} / {BADGES.length} rozet
                    açıldı · En iyi seri: {progress.bestStreak} · Toplam çözüm:{' '}
                    {progress.totalSolved}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Kapat"
                className="w-10 h-10 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Badge Grid */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {BADGES.map((badge) => {
                  const unlocked = progress.unlockedBadgeIds.includes(badge.id);
                  const isEquipped =
                    progress.equippedTitle === badge.rewardTitle;

                  return (
                    <div
                      key={badge.id}
                      className={`rounded-2xl border-2 p-4 flex flex-col justify-between gap-3 transition-colors ${
                        unlocked
                          ? 'bg-white border-amber-300 shadow-xs'
                          : 'bg-slate-50 border-slate-200 opacity-80'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                            unlocked ? 'bg-amber-50' : 'bg-slate-200/70'
                          }`}
                        >
                          {unlocked ? (
                            renderBadgeIcon(
                              badge.iconName,
                              badge.accentColor,
                              true
                            )
                          ) : (
                            <Lock className="w-5 h-5 text-slate-400" />
                          )}
                        </div>

                        <div className="min-w-0 space-y-1">
                          <div className="font-display font-bold text-base text-slate-900">
                            {badge.title}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                            {unlocked ? badge.description : badge.requirementText}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 gap-2">
                        <span className="text-xs font-semibold text-slate-500 truncate">
                          Unvan: {badge.rewardTitle}
                        </span>

                        {unlocked ? (
                          <button
                            type="button"
                            onClick={() => onEquipTitle(badge.rewardTitle)}
                            disabled={isEquipped}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                              isEquipped
                                ? 'bg-emerald-100 text-emerald-800 cursor-default'
                                : 'bg-sky-500 hover:bg-sky-600 text-white'
                            }`}
                          >
                            {isEquipped && <Check className="w-3.5 h-3.5" />}
                            <span>
                              {isEquipped ? 'Kullanılıyor' : 'Unvanı Kullan'}
                            </span>
                          </button>
                        ) : (
                          <span className="text-xs font-semibold text-slate-400 whitespace-nowrap">
                            Kilitli
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer with safe reset */}
            <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>İlerlemeyi Sıfırla</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-rose-700">
                    Tüm yıldız ve rozetler silinsin mi?
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                  >
                    Evet, Sıfırla
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Vazgeç
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Oyuna Dön
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
