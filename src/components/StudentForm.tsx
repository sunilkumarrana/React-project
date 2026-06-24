import React, { useState, useEffect } from 'react';
import { Save, X, Sparkles, AlertCircle, HelpCircle, UserPlus, FileSpreadsheet } from 'lucide-react';
import { Student } from '../types';

interface StudentFormProps {
  isOpen: boolean;
  onClose: () => void;
  onAddStudent: (student: Student) => boolean;
  onUpdateStudent: (student: Student) => void;
  editingStudent: Student | null;
  clearEditing: () => void;
  existingStudents: Student[];
}

/**
 * Premium slide-over modal form with pristine animations,
 * real-time validation, and modern SaaS form inputs.
 */
export default function StudentForm({
  isOpen,
  onClose,
  onAddStudent,
  onUpdateStudent,
  editingStudent,
  clearEditing,
  existingStudents,
}: StudentFormProps) {
  const [rollNumber, setRollNumber] = useState('');
  const [name, setName] = useState('');
  const [marks, setMarks] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Synchronise state when edit triggers
  useEffect(() => {
    if (editingStudent) {
      setRollNumber(editingStudent.rollNumber);
      setName(editingStudent.name);
      setMarks(editingStudent.marks.toString());
      setErrors({});
    } else {
      setRollNumber('');
      setName('');
      setMarks('');
      setErrors({});
    }
  }, [editingStudent, isOpen]);

  // Handle Escape key to close dialog
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const validateForm = (): boolean => {
    const tempErrors: { [key: string]: string } = {};
    let isValid = true;

    if (!rollNumber.trim()) {
      tempErrors.rollNumber = 'Roll number is required.';
      isValid = false;
    } else if (!/^[A-Za-z0-9-/]+$/.test(rollNumber.trim())) {
      tempErrors.rollNumber = 'Roll number must be alphanumeric with standard hyphens/slashes.';
      isValid = false;
    } else if (!editingStudent) {
      const isDuplicate = existingStudents.some(
        (s) => s.rollNumber.toLowerCase() === rollNumber.trim().toLowerCase()
      );
      if (isDuplicate) {
        tempErrors.rollNumber = 'This Roll Number is already registered.';
        isValid = false;
      }
    }

    if (!name.trim()) {
      tempErrors.name = 'Student name is required.';
      isValid = false;
    } else if (name.trim().length < 2) {
      tempErrors.name = 'Name must be at least 2 characters long.';
      isValid = false;
    } else if (!/^[A-Za-z\s.]+$/.test(name.trim())) {
      tempErrors.name = 'Name can only contain letters, periods, and spaces.';
      isValid = false;
    }

    if (marks === '') {
      tempErrors.marks = 'Marks are required.';
      isValid = false;
    } else {
      const marksNum = Number(marks);
      if (isNaN(marksNum)) {
        tempErrors.marks = 'Marks must be a valid number.';
        isValid = false;
      } else if (marksNum < 0 || marksNum > 100) {
        tempErrors.marks = 'Marks must be between 0 and 100.';
        isValid = false;
      }
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate standard premium SaaS API lag
    setTimeout(() => {
      const studentData: Student = {
        rollNumber: rollNumber.trim().toUpperCase(),
        name: name.trim().replace(/\s+/g, ' '),
        marks: Math.round(Number(marks) * 10) / 10,
      };

      if (editingStudent) {
        onUpdateStudent(studentData);
        onClose();
      } else {
        const success = onAddStudent(studentData);
        if (success) {
          setRollNumber('');
          setName('');
          setMarks('');
          setErrors({});
          onClose();
        }
      }
      setIsSubmitting(false);
    }, 450);
  };

  const handleCancel = () => {
    clearEditing();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div id="student-form-overlay" className="fixed inset-0 z-50 flex justify-end">
      {/* Dark blur backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
        onClick={handleCancel}
      />

      {/* Slide-over panel container */}
      <div
        id="student-form-sidebar-drawer"
        className="relative w-full max-w-md bg-white dark:bg-slate-800 h-full shadow-2xl flex flex-col z-10 border-l border-slate-100 dark:border-slate-700/50 animate-slide-left"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-700/50 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/20">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center">
              {editingStudent ? <Sparkles className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {editingStudent ? 'Edit Student Details' : 'Register New Student'}
              </h2>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 font-medium">
                {editingStudent ? 'Amend current academic logs.' : 'Add new entry to the roster.'}
              </p>
            </div>
          </div>

          <button
            id="close-form-btn"
            onClick={handleCancel}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form area */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Roll Number input */}
          <div className="space-y-1.5">
            <label
              htmlFor="roll-number-field"
              className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider"
            >
              Roll Number
            </label>
            <input
              id="roll-number-field"
              type="text"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              disabled={!!editingStudent}
              placeholder="e.g. SMS-2601"
              className={`w-full px-3.5 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/30 text-sm font-medium transition-all focus:outline-none focus:ring-2 ${
                editingStudent
                  ? 'border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-900/50 text-slate-400 dark:text-slate-500 font-mono cursor-not-allowed'
                  : errors.rollNumber
                  ? 'border-rose-300 dark:border-rose-500/30 focus:ring-rose-500/20'
                  : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500/10 focus:border-indigo-500'
              }`}
            />
            {editingStudent && (
              <p className="text-[10px] text-slate-400 dark:text-slate-500 flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                Roll IDs are immutable after student registration.
              </p>
            )}
            {errors.rollNumber && (
              <p className="text-[11px] text-rose-500 font-bold flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.rollNumber}
              </p>
            )}
          </div>

          {/* Student Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="student-name-field"
              className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider"
            >
              Student Name
            </label>
            <input
              id="student-name-field"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className={`w-full px-3.5 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/30 text-sm font-medium transition-all focus:outline-none focus:ring-2 ${
                errors.name
                  ? 'border-rose-300 dark:border-rose-500/30 focus:ring-rose-500/20'
                  : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500/10 focus:border-indigo-500'
              }`}
            />
            {errors.name && (
              <p className="text-[11px] text-rose-500 font-bold flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.name}
              </p>
            )}
          </div>

          {/* Marks */}
          <div className="space-y-1.5">
            <label
              htmlFor="marks-field"
              className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider"
            >
              Marks Obtained (0 - 100)
            </label>
            <div className="relative">
              <input
                id="marks-field"
                type="number"
                min="0"
                max="100"
                step="any"
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
                placeholder="0 - 100"
                className={`w-full px-3.5 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-900/30 text-sm font-bold transition-all focus:outline-none focus:ring-2 pr-10 ${
                  errors.marks
                    ? 'border-rose-300 dark:border-rose-500/30 focus:ring-rose-500/20'
                    : 'border-slate-200 dark:border-slate-700 focus:ring-indigo-500/10 focus:border-indigo-500'
                }`}
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                /100
              </span>
            </div>
            {errors.marks && (
              <p className="text-[11px] text-rose-500 font-bold flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.marks}
              </p>
            )}
          </div>
        </form>

        {/* Footer controls */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-900/20 flex gap-3">
          <button
            id="cancel-form-action-btn"
            type="button"
            onClick={handleCancel}
            className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            id="save-form-action-btn"
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex-1.5 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/15 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {editingStudent ? 'Apply Changes' : 'Register Student'}
          </button>
        </div>
      </div>
    </div>
  );
}
