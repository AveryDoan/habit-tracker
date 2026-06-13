'use client';
import { type Habit, type HabitLog } from '@/lib/supabase';
import { format, getDaysInMonth } from 'date-fns';
import { Trash2, Plus } from 'lucide-react';

interface Props {
  habits: Habit[];
  logs: HabitLog[];
  daysInMonth: number;
  currentDate: Date;
  onToggle: (habitId: string, date: string) => void;
  onDelete: (id: string) => void;
  onAddHabit: () => void;
}

export default function HabitGrid({ habits, logs, daysInMonth, currentDate, onToggle, onDelete, onAddHabit }: Props) {
  const today = format(new Date(), 'yyyy-MM-dd');
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Group days into weeks
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const weeks: number[][] = [];
  let week: number[] = [];
  for (let i = 0; i < firstDay; i++) week.push(0);
  for (const d of days) {
    week.push(d);
    if (week.length === 7) { weeks.push(week); week = []; }
  }
  if (week.length > 0) {
    while (week.length < 7) week.push(0);
    weeks.push(week);
  }

  const isCompleted = (habitId: string, day: number) => {
    const date = format(new Date(currentDate.getFullYear(), currentDate.getMonth(), day), 'yyyy-MM-dd');
    const log = logs.find(l => l.habit_id === habitId && l.date === date);
    return log?.completed ?? false;
  };

  const getWeekCount = (habitId: string, weekIdx: number) => {
    return weeks[weekIdx].filter(d => d > 0 && isCompleted(habitId, d)).length;
  };

  const getDayOfWeek = (day: number) => {
    if (day === 0) return '';
    return ['S','M','T','W','T','F','S'][new Date(currentDate.getFullYear(), currentDate.getMonth(), day).getDay()];
  };

  if (habits.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-dashed border-sage-200 p-16 text-center">
        <p className="text-gray-400 mb-4">No habits yet. Start by adding one!</p>
        <button onClick={onAddHabit} className="flex items-center gap-2 mx-auto bg-sage-500 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-sage-600 transition-colors">
          <Plus size={16} /> Add your first habit
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto scrollbar-hide">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-sage-50">
              <th className="text-left px-4 py-2.5 font-medium text-gray-600 w-36 sticky left-0 bg-sage-50">DAILY HABITS</th>
              <th className="px-2 py-2.5 font-medium text-gray-400 text-center w-12">GOAL</th>
              {weeks.map((_, wi) => (
                <th key={wi} colSpan={7} className="text-center font-medium text-gray-500 border-l border-sage-100 py-2.5">WEEK {wi + 1}</th>
              ))}
              <th className="px-3 py-2.5 font-medium text-gray-500 border-l border-sage-100 text-center">DONE</th>
              <th className="px-3 py-2.5 font-medium text-gray-500 text-center">%</th>
              <th className="w-8"></th>
            </tr>
            <tr className="border-b border-sage-100">
              <th className="sticky left-0 bg-white"></th>
              <th></th>
              {weeks.map((wk, wi) =>
                wk.map((d, di) => (
                  <th key={`${wi}-${di}`} className={`text-center py-1 font-normal text-gray-400 ${wi > 0 && di === 0 ? 'border-l border-sage-100' : ''}`}>
                    {d > 0 ? (
                      <div>
                        <div className="text-gray-300">{getDayOfWeek(d)}</div>
                        <div className={`font-medium ${
                          format(new Date(currentDate.getFullYear(), currentDate.getMonth(), d), 'yyyy-MM-dd') === today
                            ? 'text-sage-600' : 'text-gray-500'
                        }`}>{d}</div>
                      </div>
                    ) : ''}
                  </th>
                ))
              )}
              <th className="border-l border-sage-100"></th>
              <th></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {habits.map((habit, ri) => {
              const done = days.filter(d => isCompleted(habit.id, d)).length;
              const pct = habit.goal > 0 ? Math.round((done / habit.goal) * 100) : 0;
              return (
                <tr key={habit.id} className={`border-b border-gray-50 hover:bg-sage-50/30 transition-colors ${ri % 2 === 0 ? '' : 'bg-gray-50/30'}`}>
                  <td className="px-4 py-2 text-gray-700 font-medium sticky left-0 bg-inherit">{habit.name}</td>
                  <td className="text-center text-gray-400 py-2">{habit.goal}</td>
                  {weeks.map((wk, wi) =>
                    wk.map((d, di) => {
                      const date = d > 0 ? format(new Date(currentDate.getFullYear(), currentDate.getMonth(), d), 'yyyy-MM-dd') : '';
                      const checked = d > 0 && isCompleted(habit.id, d);
                      return (
                        <td key={`${wi}-${di}`} className={`text-center py-1.5 ${wi > 0 && di === 0 ? 'border-l border-sage-100' : ''}`}>
                          {d > 0 && (
                            <button
                              onClick={() => onToggle(habit.id, date)}
                              className={`w-5 h-5 rounded border transition-all ${
                                checked
                                  ? 'border-sage-500 bg-sage-500'
                                  : 'border-gray-300 hover:border-sage-300'
                              }`}
                              title={date}
                            >
                              {checked && <svg viewBox="0 0 12 10" className="w-full h-full p-0.5" fill="none"><polyline points="1,5 4.5,8.5 11,1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                            </button>
                          )}
                        </td>
                      );
                    })
                  )}
                  <td className="border-l border-sage-100 text-center text-gray-600 px-3">{done}</td>
                  <td className="text-center px-2">
                    <div className="flex items-center gap-1">
                      <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full" style={{ width: `${Math.min(pct, 100)}%`, backgroundColor: habit.color }} />
                      </div>
                      <span className="text-gray-500 text-xs w-9 text-right">{pct}%</span>
                    </div>
                  </td>
                  <td className="pr-3">
                    <button onClick={() => onDelete(habit.id)} className="text-gray-200 hover:text-red-400 transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
