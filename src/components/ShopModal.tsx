import React from 'react';
import { ShopItem, UserProfile } from '../types';
import { X, Coins, Heart, Shield, Zap, Palette, Crown, Rocket } from 'lucide-react';

interface ShopModalProps {
  items: ShopItem[];
  profile: UserProfile;
  onBuyItem: (item: ShopItem) => void;
  onClose: () => void;
}

const shopIconMap: Record<string, React.FC<{ className?: string }>> = {
  Heart,
  Shield,
  Zap,
  Palette,
  Crown,
  Rocket
};

export const ShopModal: React.FC<ShopModalProps> = ({
  items,
  profile,
  onBuyItem,
  onClose
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-6 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center font-black">
              🛒
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">Внутриигровой магазин</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Тратьте монеты на полезные усиления и кастомизацию</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* User Balance */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coins className="w-6 h-6 fill-amber-200 text-white" />
            <span className="font-bold text-sm">Ваш баланс:</span>
          </div>
          <div className="text-xl font-black">{profile.coins} монет</div>
        </div>

        {/* Shop Items List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item) => {
            const Icon = shopIconMap[item.icon] || Heart;
            const isOwned = profile.inventory.includes(item.id);
            const canAfford = profile.coins >= item.price;

            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400 text-sm">
                      <Coins className="w-4 h-4 fill-amber-400" />
                      <span>{item.price}</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">{item.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.description}</p>
                </div>

                <button
                  disabled={isOwned || !canAfford}
                  onClick={() => onBuyItem(item)}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs transition ${
                    isOwned
                      ? 'bg-slate-200 dark:bg-slate-700 text-slate-500 cursor-not-allowed'
                      : canAfford
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                      : 'bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {isOwned ? 'Куплено' : canAfford ? 'Приобрести' : 'Недостаточно монет'}
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
