'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { X } from 'lucide-react';

const COLORS = ['#7aaa7a','#5a9060','#a8c8a8','#467550','#b8d4b8','#2f4d36','#d0e1d0','#b84c2e','#e8b4a0','#8b6914'];
const PRESET_HABITS = ['drink water','read a book','journal','meditate for 5 mins','go to a yoga class','eat healthy','10min walk','sit in the sun','cook dinner','exercise','no social media','sleep 8 hours'];

interface Props {
  onClose: () => void;
  onSave: () => void;
}

export default function AddHabitModal({ onClose, onSave }: Props) {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState(20);
  const [color, setColor] = useState(COLORS[0]);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!name.trim()) return;
    setSaving(true);
    await supabase.from('habits').insert({ name: name.trim(), goal, color });
    setSaving(false);
    onSave();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-lg font-medium text-gray-800">Add a new habit</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label className="text-xs uppercase tracking-wide text-gray-400 mb-2 block">Habit name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. drink water"
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-transparent"
              onKeyDown={e => e.key === 'Enter' && save()}
              autoFocus
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {PRESET_HABITS.map(p => (
                <button key={p} onClick={() => setName(p)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                    name === p ? 'bg-sage-100 border-sage-400 text-sage-700' : 'border-gray-200 text-gray-500 hover:border-sage-300'
                  }`}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wide text-gray-400 mb-2 block">Monthly goal (days)</label>
            <div className="flex items-center gap-3">
              <input type="range" min={1} max={31} value={goal} onChange={e => setGoal(+e.target.value)}
                className="flex-1 accent-sage-500" />
              <span className="text-sm font-medium text-gray-700 w-8 text-center">{goal}</span>
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wide text-gray-400 mb-2 block">Colour</label>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map(c => (
                <button key={c} onClick={() => setColor(c)}
                  className={`w-7 h-7 rounded-full transition-all ${color === c ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : 'hover:scale-105'}`}
                  style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-lg text-sm hover:bg-gray-50 transition-colors">Cancel</button>
          <button onClick={save} disabled={!name.trim() || saving}
            className="flex-1 bg-sage-500 hover:bg-sage-600 disabled:opacity-50 text-white py-2.5 rounded-lg text-sm font-medium transition-colors">
            {saving ? 'Saving...' : '+ Add Habit'}
          </button>
        </div>
      </div>
    </div>
  );
}
