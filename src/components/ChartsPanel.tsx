'use client';
import { type Habit, type HabitLog } from '@/lib/supabase';
import { format, eachDayOfInterval, startOfMonth, endOfMonth } from 'date-fns';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

interface Props {
  habits: Habit[];
  logs: HabitLog[];
  currentDate: Date;
  daysInMonth: number;
}

const COLORS = ['#7aaa7a','#a8c8a8','#5a9060','#467550','#d0e1d0','#395f42','#2f4d36'];

export default function ChartsPanel({ habits, logs, currentDate, daysInMonth }: Props) {
  const days = eachDayOfInterval({ start: startOfMonth(currentDate), end: endOfMonth(currentDate) });

  // Progress over time (total completions per day)
  const progressData = days.map(d => {
    const dateStr = format(d, 'yyyy-MM-dd');
    const count = logs.filter(l => l.date === dateStr && l.completed).length;
    return { day: format(d, 'd'), date: dateStr, count };
  });

  // Per-habit completion %
  const habitPctData = habits.map(h => {
    const done = logs.filter(l => l.habit_id === h.id && l.completed).length;
    const pct = h.goal > 0 ? Math.round((done / h.goal) * 100) : 0;
    return { name: h.name, pct, goal: h.goal, done, color: h.color };
  });

  // Weekly bar breakdown
  const weeklyData = Array.from({ length: 5 }, (_, wi) => {
    const label = `Week ${wi + 1}`;
    const startDay = wi * 7 + 1;
    const endDay = Math.min(startDay + 6, daysInMonth);
    const weekDays = Array.from({ length: endDay - startDay + 1 }, (_, i) => startDay + i);
    const completions = weekDays.reduce((sum, d) => {
      const dateStr = format(new Date(currentDate.getFullYear(), currentDate.getMonth(), d), 'yyyy-MM-dd');
      return sum + logs.filter(l => l.date === dateStr && l.completed).length;
    }, 0);
    const possible = weekDays.length * habits.length;
    return { label, completions, pct: possible > 0 ? Math.round((completions / possible) * 100) : 0 };
  }).filter(w => w.completions > 0 || w.label === 'Week 1');

  // Pie: overall completion vs missed
  const totalPossible = habits.reduce((s, h) => s + h.goal, 0);
  const totalDone = logs.filter(l => l.completed).length;
  const pieData = [
    { name: 'Completed', value: totalDone },
    { name: 'Remaining', value: Math.max(totalPossible - totalDone, 0) },
  ];

  return (
    <div className="space-y-4">
      {/* Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-xs uppercase tracking-wide text-gray-400 mb-3">Progress Over Time</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={progressData}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7aaa7a" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#7aaa7a" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 10 }} interval={2} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Area type="monotone" dataKey="count" stroke="#7aaa7a" strokeWidth={2} fill="url(#grad)" name="Completions" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-xs uppercase tracking-wide text-gray-400 mb-3">Overall Completion</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" startAngle={90} endAngle={-270}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={i === 0 ? '#7aaa7a' : '#e8f0e8'} />
                ))}
              </Pie>
              <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-2xl" style={{ fontSize: 24, fontWeight: 300, fill: '#467550' }}>
                {totalPossible > 0 ? Math.round((totalDone / totalPossible) * 100) : 0}%
              </text>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-xs uppercase tracking-wide text-gray-400 mb-3">Habit Completion %</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={habitPctData} layout="vertical" margin={{ left: 80 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" domain={[0, 150]} tick={{ fontSize: 10 }} tickFormatter={v => `${v}%`} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={80} />
              <Tooltip formatter={(v) => [`${v}%`, 'Completion']} />
              <Bar dataKey="pct" radius={[0, 4, 4, 0]}>
                {habitPctData.map((h, i) => <Cell key={i} fill={h.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-xs uppercase tracking-wide text-gray-400 mb-3">Weekly Progress</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="label" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} tickFormatter={v => `${v}%`} />
              <Tooltip formatter={(v) => [`${v}%`, 'Progress']} />
              <Bar dataKey="pct" fill="#7aaa7a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3: Per-habit line chart */}
      {habits.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-xs uppercase tracking-wide text-gray-400 mb-3">Daily Habit Activity</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 10 }} interval={2} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              {habits.slice(0, 5).map((h, i) => {
                const habitDayData = progressData.map(pd => ({
                  ...pd,
                  [h.name]: logs.filter(l => l.habit_id === h.id && l.date === pd.date && l.completed).length
                }));
                return (
                  <Line key={h.id} data={habitDayData} type="monotone" dataKey={h.name}
                    stroke={COLORS[i % COLORS.length]} strokeWidth={2} dot={false} />
                );
              })}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
