'use client';

import { useState, useEffect, useCallback } from 'react';
import { supabase, type Habit, type HabitLog } from '@/lib/supabase';
import HabitGrid from '@/components/HabitGrid';
import ChartsPanel from '@/components/ChartsPanel';
import AddHabitModal from '@/components/AddHabitModal';
import Header from '@/components/Header';
import StatsBar from '@/components/StatsBar';
import { getDaysInMonth, format, startOfMonth, endOfMonth } from 'date-fns';

export default function Home() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [logs, setLogs] = useState<HabitLog[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'tracker' | 'charts'>('tracker');
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const { data: habitsData } = await supabase.from('habits').select('*').order('created_at');
    const monthStart = format(startOfMonth(currentDate), 'yyyy-MM-dd');
    const monthEnd = format(endOfMonth(currentDate), 'yyyy-MM-dd');
    const { data: logsData } = await supabase
      .from('habit_logs')
      .select('*')
      .gte('date', monthStart)
      .lte('date', monthEnd);
    setHabits(habitsData || []);
    setLogs(logsData || []);
    setLoading(false);
  }, [currentDate]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const toggleLog = async (habitId: string, date: string) => {
    const existing = logs.find(l => l.habit_id === habitId && l.date === date);
    if (existing) {
      await supabase.from('habit_logs').update({ completed: !existing.completed }).eq('id', existing.id);
    } else {
      await supabase.from('habit_logs').insert({ habit_id: habitId, date, completed: true });
    }
    fetchData();
  };

  const deleteHabit = async (id: string) => {
    await supabase.from('habits').delete().eq('id', id);
    fetchData();
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const monthName = format(currentDate, 'MMMM').toLowerCase();
  const year = format(currentDate, 'yyyy');

  const completedTotal = logs.filter(l => l.completed).length;
  const goalTotal = habits.reduce((s, h) => s + h.goal, 0);
  const dailyPct = goalTotal > 0 ? Math.round((completedTotal / goalTotal) * 100) : 0;

  return (
    <main className="min-h-screen bg-cream">
      <Header
        monthName={monthName}
        year={year}
        currentDate={currentDate}
        setCurrentDate={setCurrentDate}
        onAddHabit={() => setShowAddModal(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="max-w-screen-2xl mx-auto px-4 pb-8">
        <StatsBar
          habits={habits}
          logs={logs}
          daysInMonth={daysInMonth}
          completedTotal={completedTotal}
          goalTotal={goalTotal}
          dailyPct={dailyPct}
        />

        {loading ? (
          <div className="flex items-center justify-center h-64 text-sage-500">Loading...</div>
        ) : activeTab === 'tracker' ? (
          <HabitGrid
            habits={habits}
            logs={logs}
            daysInMonth={daysInMonth}
            currentDate={currentDate}
            onToggle={toggleLog}
            onDelete={deleteHabit}
            onAddHabit={() => setShowAddModal(true)}
          />
        ) : (
          <ChartsPanel habits={habits} logs={logs} currentDate={currentDate} daysInMonth={daysInMonth} />
        )}
      </div>

      {showAddModal && (
        <AddHabitModal
          onClose={() => setShowAddModal(false)}
          onSave={fetchData}
        />
      )}
    </main>
  );
}
