'use client';
import { ChevronLeft, ChevronRight, Plus, BarChart2, Grid } from 'lucide-react';
import { addMonths, subMonths } from 'date-fns';

interface Props {
  monthName: string;
  year: string;
  currentDate: Date;
  setCurrentDate: (d: Date) => void;
  onAddHabit: () => void;
  activeTab: 'tracker' | 'charts';
  setActiveTab: (t: 'tracker' | 'charts') => void;
}

export default function Header({ monthName, year, currentDate, setCurrentDate, onAddHabit, activeTab, setActiveTab }: Props) {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-screen-2xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-serif text-gray-800">habit tracker.</h1>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <button onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="p-1 hover:bg-gray-100 rounded">
              <ChevronLeft size={16} />
            </button>
            <span className="px-2 capitalize">{monthName} {year}</span>
            <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="p-1 hover:bg-gray-100 rounded">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-parchment rounded-lg p-1">
            <button
              onClick={() => setActiveTab('tracker')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm transition-all ${
                activeTab === 'tracker' ? 'bg-white shadow text-gray-800' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Grid size={14} /> Tracker
            </button>
            <button
              onClick={() => setActiveTab('charts')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm transition-all ${
                activeTab === 'charts' ? 'bg-white shadow text-gray-800' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <BarChart2 size={14} /> Charts
            </button>
          </div>
          <button
            onClick={onAddHabit}
            className="flex items-center gap-1.5 bg-sage-500 hover:bg-sage-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <Plus size={14} /> Add Habit
          </button>
        </div>
      </div>
    </header>
  );
}
