import React from 'react';
import { Users, Award, TrendingUp, Percent, ArrowUpRight, ArrowDownRight, GraduationCap } from 'lucide-react';
import { Student } from '../types';

interface StatisticsProps {
  students: Student[];
}

/**
 * Premium SaaS Metric / KPI Bento cards.
 * Designed to feel like Vercel/Linear dashboards.
 * High readability, subtle hover elevations, and custom mock trend indications.
 */
export default function Statistics({ students }: StatisticsProps) {
  const totalStudents = students.length;

  // Calculate Average Marks
  const averageMarks = totalStudents > 0
    ? Math.round((students.reduce((sum, s) => sum + s.marks, 0) / totalStudents) * 10) / 10
    : 0;

  // Calculate Highest Marks
  const highestMarks = totalStudents > 0
    ? Math.max(...students.map(s => s.marks))
    : 0;

  // Calculate Pass/Fail counts (Passing is >= 40)
  const passStudents = students.filter(s => s.marks >= 40).length;
  const failStudents = totalStudents - passStudents;
  const passRate = totalStudents > 0
    ? Math.round((passStudents / totalStudents) * 100)
    : 0;

  return (
    <div id="statistics-bento" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Total Students Card */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5 relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              Total Students
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
              {totalStudents}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 dark:text-indigo-400 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
          <span className="inline-flex items-center gap-0.5 text-emerald-500 font-bold bg-emerald-50 dark:bg-emerald-500/10 px-1.5 py-0.5 rounded">
            <ArrowUpRight className="w-3.5 h-3.5" />
            +12%
          </span>
          <span className="truncate">vs registration target</span>
        </div>
      </div>

      {/* 2. Average Marks Card */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5 relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              Average Marks
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
              {averageMarks}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 dark:text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
          <span className="inline-flex items-center gap-0.5 text-emerald-500 font-bold bg-emerald-50 dark:bg-emerald-500/10 px-1.5 py-0.5 rounded">
            <ArrowUpRight className="w-3.5 h-3.5" />
            +4.3%
          </span>
          <span className="truncate">since midterms</span>
        </div>
      </div>

      {/* 3. Highest Marks Card */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5 relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              Highest Marks
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
              {highestMarks}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-500 dark:text-amber-400 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Award className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
          <span className="inline-flex items-center gap-0.5 text-amber-500 font-bold bg-amber-50 dark:bg-amber-500/10 px-1.5 py-0.5 rounded">
            Top Outlier
          </span>
          <span className="truncate">grade score ceiling</span>
        </div>
      </div>

      {/* 4. Passing Rate Card */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5 relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              Passing Rate
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
              {passRate}%
            </h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-500 dark:text-rose-400 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Percent className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
          <span className="truncate font-medium text-slate-500 dark:text-slate-400">
            {passStudents} Pass / {failStudents} Fail
          </span>
        </div>
      </div>
    </div>
  );
}
