import React from 'react';
import { Settings2, Database, Trash2, Info, Sparkles, Sliders } from 'lucide-react';
import { Student } from '../types';

interface SettingsProps {
  onLoadSamples: () => void;
  onClearAll: () => void;
  passingScore: number;
  setPassingScore: (val: number) => void;
  studentsCount: number;
}

export default function Settings({
  onLoadSamples,
  onClearAll,
  passingScore,
  setPassingScore,
  studentsCount,
}: SettingsProps) {
  return (
    <div id="settings-page" className="grid grid-cols-1 md:grid-cols-12 gap-6">
      
      {/* Grade thresholds */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 rounded-2xl shadow-sm p-6 md:col-span-6 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-500" />
            Academic Parameters
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Configure dynamic evaluation filters and global passing limits.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400">
              <span>Standard Passing Score</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-bold">{passingScore} Marks</span>
            </div>
            <input
              type="range"
              min="30"
              max="60"
              value={passingScore}
              onChange={(e) => setPassingScore(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <span className="text-[10px] text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <Info className="w-3.5 h-3.5 shrink-0" />
              Alters the conditional status badges class throughout the dashboard dynamically.
            </span>
          </div>
        </div>
      </div>

      {/* Database utilities */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 rounded-2xl shadow-sm p-6 md:col-span-6 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Database className="w-4 h-4 text-rose-500" />
            System Maintenance & Backup
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Quickly load template evaluation benchmarks or clear entire Local Storage states.
          </p>
        </div>

        <div className="space-y-3">
          <button
            id="settings-seed-btn"
            onClick={onLoadSamples}
            className="w-full py-2.5 px-4 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900/50 dark:hover:bg-slate-900 border border-slate-200/50 dark:border-slate-700/80 rounded-xl text-slate-700 dark:text-slate-300 font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            Seeding 5 Demo Students Records
          </button>

          <button
            id="settings-clear-btn"
            onClick={onClearAll}
            disabled={studentsCount === 0}
            className="w-full py-2.5 px-4 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/40 border border-rose-100/50 dark:border-rose-900/30 rounded-xl text-rose-600 dark:text-rose-400 font-bold text-xs disabled:opacity-40 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Purge Academic Database ({studentsCount} logs)
          </button>
        </div>
      </div>

    </div>
  );
}
