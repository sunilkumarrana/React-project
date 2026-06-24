import React, { useState } from 'react';
import { Edit2, Trash2, CheckCircle2, AlertCircle, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Student } from '../types';

interface StudentTableProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDeleteRequest: (rollNumber: string) => void;
  sortBy?: 'rollNumber' | 'name' | 'marks';
  setSortBy?: (val: 'rollNumber' | 'name' | 'marks') => void;
  sortOrder?: 'asc' | 'desc';
  setSortOrder?: (val: 'asc' | 'desc') => void;
}

/**
 * Premium SaaS tabular view similar to Stripe or Linear.
 * Features: Sticky headers, clickable head-sort triggers, custom status badges,
 * row hovers, and clean native pagination.
 */
export default function StudentTable({
  students,
  onEdit,
  onDeleteRequest,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
}: StudentTableProps) {
  // Simple Table Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const totalPages = Math.ceil(students.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStudents = students.slice(startIndex, startIndex + itemsPerPage);

  const handleSortClick = (field: 'rollNumber' | 'name' | 'marks') => {
    if (!setSortBy || !setSortOrder || !sortBy || !sortOrder) return;

    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
    setCurrentPage(1); // Reset to first page on sort
  };

  const isSorted = (field: 'rollNumber' | 'name' | 'marks') => {
    return sortBy === field;
  };

  return (
    <div id="student-table-container" className="space-y-4">
      {/* Table Wrapper with rounded border radius (16px) and subtle shadow */}
      <div className="overflow-hidden bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 rounded-2xl shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-700/50 text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {/* Roll Number Header */}
                <th
                  onClick={() => handleSortClick('rollNumber')}
                  className={`py-4 px-5 select-none ${
                    setSortBy ? 'cursor-pointer hover:text-slate-700 dark:hover:text-slate-300' : ''
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    Roll Number
                    {setSortBy && (
                      <ArrowUpDown
                        className={`w-3.5 h-3.5 transition-colors ${
                          isSorted('rollNumber') ? 'text-indigo-500' : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    )}
                  </div>
                </th>

                {/* Name Header */}
                <th
                  onClick={() => handleSortClick('name')}
                  className={`py-4 px-5 select-none ${
                    setSortBy ? 'cursor-pointer hover:text-slate-700 dark:hover:text-slate-300' : ''
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    Student Name
                    {setSortBy && (
                      <ArrowUpDown
                        className={`w-3.5 h-3.5 transition-colors ${
                          isSorted('name') ? 'text-indigo-500' : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    )}
                  </div>
                </th>

                {/* Marks Header */}
                <th
                  onClick={() => handleSortClick('marks')}
                  className={`py-4 px-5 select-none text-center ${
                    setSortBy ? 'cursor-pointer hover:text-slate-700 dark:hover:text-slate-300' : ''
                  }`}
                >
                  <div className="flex items-center justify-center gap-1.5">
                    Marks
                    {setSortBy && (
                      <ArrowUpDown
                        className={`w-3.5 h-3.5 transition-colors ${
                          isSorted('marks') ? 'text-indigo-500' : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    )}
                  </div>
                </th>

                {/* Status Header */}
                <th className="py-4 px-5 text-center select-none">Status</th>

                {/* Actions Header */}
                <th className="py-4 px-5 text-right select-none">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50 text-xs sm:text-sm">
              {paginatedStudents.map((student) => {
                const isPass = student.marks >= 40;
                return (
                  <tr
                    id={`student-row-${student.rollNumber}`}
                    key={student.rollNumber}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-900/20 transition-all duration-150 group"
                  >
                    {/* Roll Number Column */}
                    <td className="py-4 px-5">
                      <span className="font-mono font-bold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-2.5 py-1.5 rounded-lg text-[11px]">
                        {student.rollNumber}
                      </span>
                    </td>

                    {/* Student Name Column */}
                    <td className="py-4 px-5">
                      <div className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[200px]">
                        {student.name}
                      </div>
                    </td>

                    {/* Marks and Slider Column */}
                    <td className="py-4 px-5">
                      <div className="flex flex-col gap-1.5 max-w-[130px] mx-auto">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                          <span>{student.marks}</span>
                          <span className="text-[10px] text-slate-400">/ 100</span>
                        </div>
                        <div className="w-full bg-slate-100 dark:bg-slate-900 h-1 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isPass ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                            style={{ width: `${student.marks}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Pass/Fail Status Badges */}
                    <td className="py-4 px-5 text-center">
                      <div className="inline-flex items-center justify-center">
                        {isPass ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-100/50 dark:border-emerald-500/20">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            Pass
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 px-3 py-1.5 rounded-full border border-rose-100/50 dark:border-rose-500/20">
                            <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                            Fail
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Actions Row */}
                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          id={`edit-btn-${student.rollNumber}`}
                          onClick={() => onEdit(student)}
                          className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-all"
                          title="Edit Student Info"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          id={`delete-btn-${student.rollNumber}`}
                          onClick={() => onDeleteRequest(student.rollNumber)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-all"
                          title="Delete Student record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modern Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 border border-slate-100 dark:border-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1.5 border border-slate-100 dark:border-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
