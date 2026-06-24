import React from 'react';
import { Edit2, Trash2, Award, AlertTriangle, GraduationCap } from 'lucide-react';
import { Student } from '../types';

interface StudentCardProps {
  student: Student;
  onEdit: (student: Student) => void;
  onDeleteRequest: (rollNumber: string) => void;
}

/**
 * Reusable StudentCard Component
 * Beautiful container representing a student for mobile layouts.
 */
export default function StudentCard({ student, onEdit, onDeleteRequest }: StudentCardProps) {
  const isPass = student.marks >= 40;

  return (
    <div
      id={`student-card-${student.rollNumber}`}
      className="p-5 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-4 relative overflow-hidden group hover:-translate-y-0.5"
    >
      {/* Decorative tiny top corner badge indicating pass or fail with a subtle line */}
      <div
        className={`absolute top-0 left-0 w-1.5 h-full transition-colors duration-300 ${
          isPass ? 'bg-emerald-500' : 'bg-rose-500'
        }`}
      />

      <div className="pl-2">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-wider text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded font-bold uppercase">
              {student.rollNumber}
            </span>
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 truncate mt-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {student.name}
            </h3>
          </div>
          
          {/* Pass/Fail status badge */}
          {isPass ? (
            <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-100/50 dark:border-emerald-500/20">
              <Award className="w-3.5 h-3.5" />
              Pass
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[11px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-100/50 dark:border-rose-500/20">
              <AlertTriangle className="w-3.5 h-3.5" />
              Fail
            </span>
          )}
        </div>

        {/* Marks progress and numerical display */}
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
              Marks:
            </span>
            <span>{student.marks} / 100</span>
          </div>
          {/* Progress bar representing performance */}
          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isPass ? 'bg-emerald-500' : 'bg-rose-500'
              }`}
              style={{ width: `${student.marks}%` }}
            />
          </div>
        </div>
      </div>

      {/* Card interactive operations */}
      <div className="flex items-center gap-2 border-t border-slate-100 dark:border-slate-700/50 pt-3 pl-2">
        <button
          id={`edit-card-${student.rollNumber}`}
          onClick={() => onEdit(student)}
          className="flex-1 py-2 px-3 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-white dark:hover:text-white hover:bg-indigo-500 dark:hover:bg-indigo-600 rounded-lg border border-indigo-200/50 dark:border-indigo-500/30 transition-all flex items-center justify-center gap-1 cursor-pointer"
        >
          <Edit2 className="w-3.5 h-3.5" />
          Edit
        </button>
        <button
          id={`delete-card-${student.rollNumber}`}
          onClick={() => onDeleteRequest(student.rollNumber)}
          className="flex-1 py-2 px-3 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:text-white hover:bg-rose-500 rounded-lg border border-rose-200/50 dark:border-rose-500/30 transition-all flex items-center justify-center gap-1 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Delete
        </button>
      </div>
    </div>
  );
}
