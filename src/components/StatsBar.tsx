'use client';
import { type Habit, type HabitLog } from '@/lib/supabase';

interface Props {
  habits: Habit[];
  logs: HabitLog[];
  daysInMonth: number;
  completedTotal: number;
  goalTotal: number;
  dailyPct: number;
}

export default function StatsBar({ habits, logs, daysInMonth, completedTotal, goalTotal, dailyPct }: Props) {
  const topHabits = habits
    .map(h => {
      const done = logs.filter(l => l.habit_id === h.id && l.completed).length;
      const pct = h.goal > 0 ? Math.round((done / h.goal) * 100) : 0;
      return { ...h, done, pct };
    })
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 5);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-4">
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Daily Habits</div>
        <div className="flex items-end gap-2">
          <span className="text-3xl font-light text-sage-600">{dailyPct}%</span>
        </div>
        <div className="mt-2 w-full bg-gray-100 rounded-full h-1.5">
          <div className="bg-sage-400 h-1.5 rounded-full transition-all" style={{ width: `${Math.min(dailyPct, 100)}%` }} />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Completed</div>
        <div className="text-3xl font-light text-gray-800">{completedTotal} <span className="text-base text-gray-400">/ {goalTotal}</span></div>
        <div className="text-xs text-gray-400 mt-1">{habits.length} habits tracked</div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="text-xs text-gray-400 uppercase tracking-wide mb-2">Top Habits</div>
        <div className="space-y-1">
          {topHabits.slice(0, 3).map((h, i) => (
            <div key={h.id} className="flex items-center gap-2 text-xs">
              <span className="text-gray-400">{i + 1}</span>
              <span className="text-gray-700 truncate flex-1">{h.name}</span>
              <span className="text-sage-600 font-medium">{h.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="text-xs text-gray-400 uppercase tracking-wide mb-2">Habit Progress</div>
        <div className="space-y-1.5">
          {habits.slice(0, 4).map(h => {
            const done = logs.filter(l => l.habit_id === h.id && l.completed).length;
            const pct = h.goal > 0 ? Math.min(Math.round((done / h.goal) * 100), 100) : 0;
            return (
              <div key={h.id} className="flex items-center gap-2">
                <span className="text-xs text-gray-500 w-20 truncate">{h.name}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: h.color }} />
                </div>
                <span className="text-xs text-gray-500 w-8 text-right">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
