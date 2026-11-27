import React from 'react';
import { LeaderboardUser, UserProfile } from '../types';
import { Trophy, Medal, Award, Flame } from 'lucide-react';

interface LeaderboardViewProps {
  users: LeaderboardUser[];
  profile: UserProfile;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ users, profile }) => {
  // Sort users by XP descending including current user
  const sortedUsers = [
    ...users.filter(u => !u.isCurrentUser),
    { id: 'current', name: profile.name, avatar: profile.avatar, xp: profile.xp, rank: 0, isCurrentUser: true }
  ].sort((a, b) => b.xp - a.xp).map((u, idx) => ({ ...u, rank: idx + 1 }));

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6 pb-24 lg:pb-12">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 to-yellow-600 rounded-3xl p-6 text-white shadow-lg shadow-amber-500/20 flex items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold">
            <span>Алмазная лига</span>
          </div>
          <h2 className="text-2xl font-black">Еженедельный турнир</h2>
          <p className="text-amber-100 text-sm">Топ-10 пользователей переходят в следующую лигу!</p>
        </div>
        <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
          <Trophy className="w-9 h-9 fill-white text-white" />
        </div>
      </div>

      {/* Users Ranking List */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
        {sortedUsers.map((user) => {
          const isTop3 = user.rank <= 3;
          return (
            <div
              key={user.id}
              className={`flex items-center justify-between p-4 transition ${
                user.isCurrentUser
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-l-4 border-emerald-500'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${
                  user.rank === 1 ? 'bg-amber-400 text-white shadow-md' :
                  user.rank === 2 ? 'bg-slate-300 text-slate-800' :
                  user.rank === 3 ? 'bg-amber-600 text-white' :
                  'bg-slate-100 dark:bg-slate-800 text-slate-500'
                }`}>
                  {user.rank}
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/60 flex items-center justify-center text-lg shadow-sm">
                  {user.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                    {user.name}
                    {user.isCurrentUser && (
                      <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-full font-semibold">Вы</span>
                    )}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Ученик LinguaQuest</p>
                </div>
              </div>

              <div className="flex items-center gap-2 font-black text-emerald-600 dark:text-emerald-400 text-base">
                <span>{user.xp} XP</span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
