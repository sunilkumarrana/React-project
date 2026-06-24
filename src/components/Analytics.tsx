import React, { useState } from 'react';
import { Award, AlertCircle, Percent, BarChart3, PieChart, Activity, TrendingUp } from 'lucide-react';

interface Student {
  rollNumber: string;
  name: string;
  marks: number;
}

interface AnalyticsProps {
  students: Student[];
}

/**
 * Premium SVG-based responsive analytics visualizations.
 * Completely custom, lightweight, interactive, high-contrast, dark-mode compatible.
 * Bypasses library mismatches and provides micro-interaction hover details.
 */
export default function Analytics({ students }: AnalyticsProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeChart, setActiveChart] = useState<'distribution' | 'comparison' | 'grades'>('distribution');

  const total = students.length;
  if (total === 0) {
    return (
      <div id="analytics-empty-state" className="bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/50 p-8 rounded-2xl text-center space-y-3">
        <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 rounded-xl flex items-center justify-center mx-auto">
          <Activity className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">No analytical data available</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs mx-auto">
          Add student records with marks in the registry list to unlock class-wide grade distributions, curves, and pass rates.
        </p>
      </div>
    );
  }

  // 1. Calculate Grade distribution buckets
  // F (0-39), D (40-59), C (60-74), B (75-89), A (90-100)
  const buckets = [
    { label: 'A (90-100)', count: 0, color: 'rgb(99, 102, 241)', hoverColor: 'rgb(79, 70, 229)', range: [90, 100] },
    { label: 'B (75-89)', count: 0, color: 'rgb(168, 85, 247)', hoverColor: 'rgb(147, 51, 234)', range: [75, 89] },
    { label: 'C (60-74)', count: 0, color: 'rgb(59, 130, 246)', hoverColor: 'rgb(37, 99, 235)', range: [60, 74] },
    { label: 'D (40-59)', count: 0, color: 'rgb(16, 185, 129)', hoverColor: 'rgb(5, 150, 105)', range: [40, 59] },
    { label: 'F (<40)', count: 0, color: 'rgb(244, 63, 94)', hoverColor: 'rgb(225, 29, 72)', range: [0, 39] },
  ];

  students.forEach((s) => {
    if (s.marks >= 90) buckets[0].count++;
    else if (s.marks >= 75) buckets[1].count++;
    else if (s.marks >= 60) buckets[2].count++;
    else if (s.marks >= 40) buckets[3].count++;
    else buckets[4].count++;
  });

  const maxBucketCount = Math.max(...buckets.map((b) => b.count), 1);

  // 2. Pass vs Fail donut data
  const passCount = students.filter((s) => s.marks >= 40).length;
  const failCount = total - passCount;
  const passPercent = Math.round((passCount / total) * 100);

  // 3. Class average and top performant
  const avg = Math.round((students.reduce((sum, s) => sum + s.marks, 0) / total) * 10) / 10;
  const topStudent = [...students].sort((a, b) => b.marks - a.marks)[0];

  return (
    <div id="analytics-main-panel" className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 rounded-2xl shadow-sm p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-700/50 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-500" />
            Class Performance Analytics
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Real-time charts visualising student distributions, grade splits, and threshold pass rates.
          </p>
        </div>

        {/* Tab triggers */}
        <div className="flex items-center bg-slate-50 dark:bg-slate-900 p-1 rounded-xl border border-slate-100 dark:border-slate-800 self-start sm:self-auto">
          <button
            id="tab-distribution"
            onClick={() => { setActiveChart('distribution'); setHoveredIndex(null); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeChart === 'distribution'
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            Grade Distribution
          </button>
          <button
            id="tab-comparison"
            onClick={() => { setActiveChart('comparison'); setHoveredIndex(null); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeChart === 'comparison'
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            Students Comparison
          </button>
        </div>
      </div>

      {/* Analytics Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100/50 dark:border-slate-800/50">
        <div className="text-center sm:text-left space-y-1">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold">Class Average</span>
          <div className="flex items-center justify-center sm:justify-start gap-1.5">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-lg font-black text-slate-800 dark:text-slate-100">{avg} <span className="text-xs text-slate-400">/ 100</span></span>
          </div>
        </div>

        <div className="text-center sm:text-left space-y-1 border-y sm:border-y-0 sm:border-x border-slate-200/50 dark:border-slate-800 py-3 sm:py-0 sm:px-5">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold">Valedictorian</span>
          <div className="truncate text-sm font-bold text-slate-800 dark:text-slate-200">
            {topStudent ? topStudent.name : 'N/A'} <span className="text-xs text-indigo-500 font-mono">({topStudent ? topStudent.marks : 0} marks)</span>
          </div>
        </div>

        <div className="text-center sm:text-left space-y-1 sm:pl-5">
          <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold">Roster Health</span>
          <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center justify-center sm:justify-start gap-1">
            <Percent className="w-3.5 h-3.5" />
            <span>{passPercent}% Passing rate</span>
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------
          ACTIVE CHART RENDER
         ---------------------------------------------------- */}
      <div className="relative min-h-[260px] flex items-center justify-center">

        {/* CHART A: GRADE DISTRIBUTION (CUSTOM BAR CHART) */}
        {activeChart === 'distribution' && (
          <div className="w-full space-y-5 animate-fade-in">
            <div className="grid grid-cols-5 items-end gap-3 sm:gap-6 pt-6 h-40 border-b border-slate-200 dark:border-slate-700">
              {buckets.map((b, idx) => {
                const heightPercent = (b.count / maxBucketCount) * 100;
                const isHovered = hoveredIndex === idx;

                return (
                  <div
                    key={idx}
                    className="relative flex flex-col items-center group h-full justify-end cursor-pointer"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    {/* Tooltip on top of bar */}
                    <div
                      className={`absolute -top-10 bg-slate-950 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-md z-10 transition-opacity duration-200 pointer-events-none ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {b.count} Student{b.count !== 1 ? 's' : ''}
                    </div>

                    {/* Colored Bar */}
                    <div
                      className="w-full rounded-t-lg transition-all duration-300 relative overflow-hidden"
                      style={{
                        height: `${Math.max(heightPercent, 4)}%`,
                        backgroundColor: isHovered ? b.hoverColor : b.color,
                        boxShadow: isHovered ? `0 0 16px ${b.color}` : 'none'
                      }}
                    >
                      {/* Interactive shimmer lines */}
                      <div className="absolute inset-0 bg-white/10 transform -skew-x-12 translate-x-full group-hover:translate-x-[-150%] transition-transform duration-1000" />
                    </div>

                    {/* Numeric Count badge */}
                    <span className="text-xs font-black text-slate-700 dark:text-slate-300 mt-2">
                      {b.count}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Labels under distribution bars */}
            <div className="grid grid-cols-5 text-center text-[10px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400">
              {buckets.map((b, idx) => (
                <div key={idx} className="truncate px-0.5">
                  {b.label}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CHART B: STUDENTS COMPARISON (SCROLLABLE BAR CHART) */}
        {activeChart === 'comparison' && (
          <div className="w-full animate-fade-in space-y-4">
            <div className="max-h-[220px] overflow-y-auto pr-1 space-y-2.5">
              {[...students]
                .sort((a, b) => b.marks - a.marks)
                .map((s, idx) => {
                  const isPass = s.marks >= 40;
                  return (
                    <div
                      key={s.rollNumber}
                      className="flex items-center justify-between text-xs font-semibold p-2 rounded-xl bg-slate-50 dark:bg-slate-900/30 hover:bg-indigo-50/30 dark:hover:bg-slate-900/60 border border-slate-100 dark:border-slate-800 transition-colors"
                    >
                      <div className="flex items-center gap-2 max-w-[150px] sm:max-w-xs truncate">
                        <span className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center font-mono text-[10px] font-bold">
                          {idx + 1}
                        </span>
                        <span className="text-slate-800 dark:text-slate-200 truncate">{s.name}</span>
                      </div>

                      <div className="flex-1 mx-4 max-w-[300px] hidden sm:block">
                        <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${isPass ? 'bg-indigo-500' : 'bg-rose-500'}`}
                            style={{ width: `${s.marks}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="font-bold text-slate-700 dark:text-slate-300">{s.marks}</span>
                        <span className="text-[10px] text-slate-400">marks</span>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
