import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  isDarkMode: boolean;
  onToggle: () => void;
}

/**
 * Reusable ThemeToggle Component
 * Renders an animated, stylized button to toggle between Light and Dark mode.
 */
export default function ThemeToggle({ isDarkMode, onToggle }: ThemeToggleProps) {
  return (
    <button
      id="theme-toggle-btn"
      onClick={onToggle}
      className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md shadow-sm hover:shadow transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-indigo-500"
      aria-label="Toggle theme"
    >
      <div className="relative w-6 h-6 overflow-hidden">
        {/* Sun Icon */}
        <span
          className={`absolute inset-0 transform transition-transform duration-500 flex items-center justify-center ${
            isDarkMode ? 'translate-y-8 rotate-45 opacity-0' : 'translate-y-0 rotate-0 opacity-100'
          }`}
        >
          <Sun className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform duration-300" />
        </span>
        
        {/* Moon Icon */}
        <span
          className={`absolute inset-0 transform transition-transform duration-500 flex items-center justify-center ${
            isDarkMode ? 'translate-y-0 rotate-0 opacity-100' : '-translate-y-8 -rotate-45 opacity-0'
          }`}
        >
          <Moon className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
        </span>
      </div>
    </button>
  );
}
