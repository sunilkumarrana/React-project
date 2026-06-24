import React from 'react';
import { Search, X, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: 'rollNumber' | 'name' | 'marks';
  setSortBy: (field: 'rollNumber' | 'name' | 'marks') => void;
  sortOrder: 'asc' | 'desc';
  setSortOrder: (order: 'asc' | 'desc') => void;
  filterStatus: 'all' | 'pass' | 'fail';
  setFilterStatus: (status: 'all' | 'pass' | 'fail') => void;
}

/**
 * Reusable SearchBar Component
 * Includes advanced search input, sorting selectors, and status filtering in a modern bar.
 */
export default function SearchBar({
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
  filterStatus,
  setFilterStatus,
}: SearchBarProps) {
  return (
    <div
      id="search-bar-container"
      className="p-4 bg-white/75 dark:bg-slate-800/75 backdrop-blur-md rounded-2xl border border-slate-100 dark:border-slate-700/50 shadow-sm space-y-4"
    >
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400 dark:text-slate-500" />
          </div>
          <input
            id="student-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name or roll number..."
            className="w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-slate-900/60 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all duration-300"
          />
          {searchQuery && (
            <button
              id="clear-search-btn"
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filters and Sorting Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <div className="flex items-center bg-slate-100/80 dark:bg-slate-900/80 p-1 rounded-xl border border-slate-200/50 dark:border-slate-700/50">
            <button
              id="filter-all-btn"
              type="button"
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                filterStatus === 'all'
                  ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              All
            </button>
            <button
              id="filter-pass-btn"
              type="button"
              onClick={() => setFilterStatus('pass')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                filterStatus === 'pass'
                  ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20'
                  : 'text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400'
              }`}
            >
              Pass
            </button>
            <button
              id="filter-fail-btn"
              type="button"
              onClick={() => setFilterStatus('fail')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                filterStatus === 'fail'
                  ? 'bg-rose-500 text-white shadow-sm shadow-rose-500/20'
                  : 'text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400'
              }`}
            >
              Fail
            </button>
          </div>
        </div>
      </div>

      {/* Sorting Sub-row */}
      <div className="flex flex-wrap items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/50 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-500" />
          <span>Sort options:</span>
        </div>
        <div className="flex items-center gap-3 mt-1.5 sm:mt-0">
          {/* Field Selection */}
          <div className="flex items-center gap-1.5">
            <label htmlFor="sort-select" className="sr-only">Sort by</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'rollNumber' | 'name' | 'marks')}
              className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="rollNumber">Roll Number</option>
              <option value="name">Student Name</option>
              <option value="marks">Marks obtained</option>
            </select>
          </div>

          {/* Toggle Order Button */}
          <button
            id="toggle-sort-order-btn"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={sortOrder === 'asc' ? 'Ascending Order' : 'Descending Order'}
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-indigo-500" />
            <span className="capitalize">{sortOrder}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
