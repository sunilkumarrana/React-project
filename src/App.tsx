import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Sparkles,
  Plus,
  Database,
  Trash2,
  AlertTriangle,
  FileSpreadsheet,
  CheckCircle2,
  XCircle,
  Info,
  LayoutDashboard,
  Users,
  Activity,
  FileText,
  Settings as SettingsIcon,
  Bell,
  Search,
  User,
  ChevronDown,
  Menu,
  X,
  PlusCircle,
  HelpCircle
} from 'lucide-react';

// Import Types
import { Student, Toast, SidebarTab } from './types';

// Import Custom Redesigned Components
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import StudentCard from './components/StudentCard';
import Statistics from './components/Statistics';
import SearchBar from './components/SearchBar';
import ThemeToggle from './components/ThemeToggle';
import Analytics from './components/Analytics';
import Reports from './components/Reports';
import Settings from './components/Settings';

// Default initial state for instant, premium evaluation
const SEED_STUDENTS: Student[] = [
  { rollNumber: 'SMS-2601', name: 'Sunil Kumar Rana', marks: 92 },
  { rollNumber: 'SMS-2602', name: 'Aarav Sharma', marks: 78 },
  { rollNumber: 'SMS-2603', name: 'Sophia Watson', marks: 35 },
  { rollNumber: 'SMS-2604', name: 'Michael Chen', marks: 63 },
  { rollNumber: 'SMS-2605', name: 'Priya Patel', marks: 85 }
];

export default function App() {
  // ----------------------------------------------------
  // Local Database Persistence & Active Tab States
  // ----------------------------------------------------
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('sms_student_records');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved students.', e);
      }
    }
    return SEED_STUDENTS;
  });

  const [activeTab, setActiveTab] = useState<SidebarTab>('dashboard');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('sms_theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Global pass threshold setting (Default: 40)
  const [passingScore, setPassingScore] = useState<number>(40);

  // Modal / Drawer Trigger States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [deleteRequestRoll, setDeleteRequestRoll] = useState<string | null>(null);

  // Search & Filtering States
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'rollNumber' | 'name' | 'marks'>('rollNumber');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pass' | 'fail'>('all');

  // UI Micro-States: Notifications, Profile drop, Mobile menu
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // ----------------------------------------------------
  // Synchronization hooks
  // ----------------------------------------------------
  useEffect(() => {
    localStorage.setItem('sms_student_records', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('sms_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('sms_theme', 'light');
    }
  }, [isDarkMode]);

  // Toast Alerts Trigger
  const triggerToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const newToast: Toast = {
      id: Date.now().toString() + Math.random().toString(),
      message,
      type,
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // ----------------------------------------------------
  // Database CRUD Actions
  // ----------------------------------------------------
  const handleAddStudent = (newStudent: Student): boolean => {
    const exists = students.some(
      (s) => s.rollNumber.toLowerCase() === newStudent.rollNumber.toLowerCase()
    );
    if (exists) {
      triggerToast(`Roll ID "${newStudent.rollNumber}" already exists.`, 'error');
      return false;
    }

    setStudents((prev) => [newStudent, ...prev]);
    triggerToast(`"${newStudent.name}" registered successfully.`, 'success');
    return true;
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents((prev) =>
      prev.map((s) => (s.rollNumber === updatedStudent.rollNumber ? updatedStudent : s))
    );
    setEditingStudent(null);
    triggerToast(`"${updatedStudent.name}" updated successfully.`, 'success');
  };

  const handleEditTrigger = (student: Student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const confirmDeleteRecord = () => {
    if (!deleteRequestRoll) return;
    const target = students.find((s) => s.rollNumber === deleteRequestRoll);
    setStudents((prev) => prev.filter((s) => s.rollNumber !== deleteRequestRoll));
    
    if (editingStudent && editingStudent.rollNumber === deleteRequestRoll) {
      setEditingStudent(null);
    }
    setDeleteRequestRoll(null);
    triggerToast(`Record for "${target ? target.name : 'student'}" purged.`, 'info');
  };

  const handleLoadSamples = () => {
    setStudents(SEED_STUDENTS);
    triggerToast('Benchmark registers populated.', 'success');
  };

  const handleClearAll = () => {
    setStudents([]);
    setEditingStudent(null);
    triggerToast('All registries wiped cleanly.', 'info');
  };

  // ----------------------------------------------------
  // Search, Filters & Sorting Application
  // ----------------------------------------------------
  const filteredAndSortedStudents = students
    .filter((student) => {
      const matchQuery =
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase());

      const isPass = student.marks >= passingScore;
      if (filterStatus === 'pass') return matchQuery && isPass;
      if (filterStatus === 'fail') return matchQuery && !isPass;
      return matchQuery;
    })
    .sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'marks') {
        comparison = a.marks - b.marks;
      } else if (sortBy === 'name') {
        comparison = a.name.localeCompare(b.name);
      } else {
        comparison = a.rollNumber.localeCompare(b.rollNumber, undefined, {
          numeric: true,
          sensitivity: 'base',
        });
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  // Mock Notifications
  const mockNotifications = [
    { id: '1', title: 'Grade analysis updated', desc: 'Standard averages compiled automatically.', time: 'Just now' },
    { id: '2', title: 'Database synchronized', desc: 'Offline storage refreshed with cloud replicas.', time: '5m ago' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300 flex">
      
      {/* ----------------------------------------------------
          PERSISTENT SIDEBAR NAVIGATION (Desktop & Tablet)
         ---------------------------------------------------- */}
      <aside
        id="desktop-sidebar-navigation"
        className="hidden md:flex flex-col w-64 bg-white dark:bg-slate-800 border-r border-slate-100 dark:border-slate-700/50 h-screen sticky top-0 shrink-0 z-20"
      >
        {/* Brand Header */}
        <div className="h-16 px-6 flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-700/50">
          <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-600/15 shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-black text-slate-800 dark:text-slate-100 tracking-tight leading-none">
              Academy OS
            </h1>
            <span className="text-[10px] text-indigo-500 font-extrabold tracking-widest uppercase">
              RECORDS REGISTRY
            </span>
          </div>
        </div>

        {/* Tab Item Links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          <button
            id="sidebar-nav-dashboard"
            onClick={() => { setActiveTab('dashboard'); setIsMobileSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-slate-50 dark:bg-slate-900 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50/50 dark:hover:bg-slate-900/10'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            Overview Dashboard
          </button>

          <button
            id="sidebar-nav-students"
            onClick={() => { setActiveTab('students'); setIsMobileSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === 'students'
                ? 'bg-slate-50 dark:bg-slate-900 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50/50 dark:hover:bg-slate-900/10'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            Students Roster
          </button>

          <button
            id="sidebar-nav-analytics"
            onClick={() => { setActiveTab('analytics'); setIsMobileSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === 'analytics'
                ? 'bg-slate-50 dark:bg-slate-900 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50/50 dark:hover:bg-slate-900/10'
            }`}
          >
            <Activity className="w-4 h-4 shrink-0" />
            Class Analytics
          </button>

          <button
            id="sidebar-nav-reports"
            onClick={() => { setActiveTab('reports'); setIsMobileSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === 'reports'
                ? 'bg-slate-50 dark:bg-slate-900 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50/50 dark:hover:bg-slate-900/10'
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            Data compilations
          </button>

          <button
            id="sidebar-nav-settings"
            onClick={() => { setActiveTab('settings'); setIsMobileSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === 'settings'
                ? 'bg-slate-50 dark:bg-slate-900 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50/50 dark:hover:bg-slate-900/10'
            }`}
          >
            <SettingsIcon className="w-4 h-4 shrink-0" />
            Settings
          </button>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-700/50 bg-slate-50/30 dark:bg-slate-900/10 text-[10px] font-bold text-slate-400 text-center">
          Ver. 2026.1.1
        </div>
      </aside>

      {/* ----------------------------------------------------
          MOBILE SIDEBAR OVERLAY / DRAWER MENU
         ---------------------------------------------------- */}
      {isMobileSidebarOpen && (
        <div id="mobile-sidebar-overlay" className="fixed inset-0 z-50 flex md:hidden">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setIsMobileSidebarOpen(false)} />
          <div className="relative w-64 bg-white dark:bg-slate-800 h-full flex flex-col p-5 border-r border-slate-100 dark:border-slate-700 animate-slide-right">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700/50 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
                <span className="text-sm font-black text-slate-800 dark:text-slate-100">Academy OS</span>
              </div>
              <button onClick={() => setIsMobileSidebarOpen(false)} className="text-slate-400 p-1 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1.5">
              {['dashboard', 'students', 'analytics', 'reports', 'settings'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => { setActiveTab(tab as SidebarTab); setIsMobileSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-xs font-bold rounded-xl transition-all capitalize ${
                    activeTab === tab
                      ? 'bg-slate-50 dark:bg-slate-900 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  {tab === 'dashboard' && <LayoutDashboard className="w-4 h-4" />}
                  {tab === 'students' && <Users className="w-4 h-4" />}
                  {tab === 'analytics' && <Activity className="w-4 h-4" />}
                  {tab === 'reports' && <FileText className="w-4 h-4" />}
                  {tab === 'settings' && <SettingsIcon className="w-4 h-4" />}
                  {tab}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          RIGHT HAND COLUMN: HEADER + PAGES
         ---------------------------------------------------- */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* TOP NAVIGATION HEADER */}
        <header id="top-navigation-header" className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-700/50 h-16 flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3.5">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="p-2 -ml-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 md:hidden rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <h2 className="text-sm font-black text-slate-800 dark:text-slate-100 capitalize tracking-tight flex items-center gap-1.5">
              <span className="text-slate-400 font-medium">Pages</span>
              <span className="text-slate-300 dark:text-slate-700">/</span>
              {activeTab}
            </h2>
          </div>

          <div className="flex items-center gap-3.5">
            {/* Embedded Search (only shown if not already searching in tables) */}
            <div className="relative hidden lg:block w-48">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Global filter..."
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 text-xs rounded-xl border border-slate-200 dark:border-slate-700/50 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>

            {/* Notification drop */}
            <div className="relative">
              <button
                onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-indigo-600 rounded-full" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2.5 w-80 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-xl p-4 space-y-3 z-30 animate-fade-in">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Alert Center</h4>
                  <div className="space-y-3 divide-y divide-slate-50 dark:divide-slate-700/50">
                    {mockNotifications.map((n) => (
                      <div key={n.id} className="pt-2.5 first:pt-0 space-y-0.5">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{n.title}</span>
                        <p className="text-[10px] text-slate-400 leading-normal">{n.desc}</p>
                        <span className="text-[9px] text-indigo-500 font-bold block">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle component */}
            <ThemeToggle isDarkMode={isDarkMode} onToggle={() => setIsDarkMode(!isDarkMode)} />

            {/* User Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
                className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <div className="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs">
                  SR
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showProfile && (
                <div className="absolute right-0 mt-2.5 w-56 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-xl p-4 space-y-3.5 z-30 animate-fade-in">
                  <div className="space-y-0.5 border-b border-slate-100 dark:border-slate-700/50 pb-2.5">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">Sunil Kumar Rana</span>
                    <span className="text-[10px] text-slate-400 font-mono">sunilkumarrana6592@gmail.com</span>
                  </div>
                  <div className="space-y-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                    <button onClick={() => { setActiveTab('settings'); setShowProfile(false); }} className="w-full text-left hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-2">
                      <User className="w-3.5 h-3.5" /> Account Parameters
                    </button>
                    <button onClick={() => { handleLoadSamples(); setShowProfile(false); }} className="w-full text-left hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-2 text-indigo-500">
                      <Database className="w-3.5 h-3.5" /> Seed Data
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* ----------------------------------------------------
            MAIN LAYOUT SWITCH
           ---------------------------------------------------- */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div id="overview-tab-view" className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight flex items-center gap-2">
                    Academic Command Console
                  </h1>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                    Consolidated KPI aggregates, metrics indicators, and registration quick-controls.
                  </p>
                </div>

                <div className="flex gap-2.5">
                  <button
                    id="add-student-btn"
                    onClick={() => { setEditingStudent(null); setIsFormOpen(true); }}
                    className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/15 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Student
                  </button>
                </div>
              </div>

              {/* KPI metrics */}
              <Statistics students={students} />

              {/* SVG interactive overview chart panel */}
              <Analytics students={students} />

              {/* Recent activity widget */}
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 p-6 rounded-2xl shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700/50">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Latest Roster Enrollments
                  </h3>
                  <button
                    onClick={() => setActiveTab('students')}
                    className="text-xs text-indigo-500 hover:underline font-bold"
                  >
                    View all roster
                  </button>
                </div>

                {students.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">No active student enrollment registers.</p>
                ) : (
                  <div className="space-y-3.5">
                    {students.slice(0, 3).map((s) => (
                      <div key={s.rollNumber} className="flex items-center justify-between text-xs sm:text-sm p-3 bg-slate-50/50 dark:bg-slate-900/20 rounded-xl border border-slate-100/50 dark:border-slate-800/50">
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded text-[10px]">
                            {s.rollNumber}
                          </span>
                          <span className="font-bold text-slate-800 dark:text-slate-200">{s.name}</span>
                        </div>
                        <span className="font-extrabold text-slate-700 dark:text-slate-300">{s.marks} Marks</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: STUDENTS MANAGEMENT ROSTER */}
          {activeTab === 'students' && (
            <div id="students-tab-view" className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
                    Academic Roster Registry
                  </h1>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                    Locate, search, filter, and adjust score evaluations for registered students.
                  </p>
                </div>

                <button
                  id="add-student-roster-btn"
                  onClick={() => { setEditingStudent(null); setIsFormOpen(true); }}
                  className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/15 flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Student
                </button>
              </div>

              {/* Advanced search toolbar */}
              <SearchBar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                sortBy={sortBy}
                setSortBy={setSortBy}
                sortOrder={sortOrder}
                setSortOrder={setSortOrder}
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
              />

              {/* Roster table list */}
              {filteredAndSortedStudents.length === 0 ? (
                <div className="p-12 text-center bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center min-h-[300px]">
                  <FileSpreadsheet className="w-10 h-10 text-slate-400 mb-3" />
                  <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">No matching results</h3>
                  <p className="text-xs text-slate-400 max-w-sm mb-4">Try clearing query terms or toggle status filter triggers.</p>
                  <button
                    onClick={() => { setSearchQuery(''); setFilterStatus('all'); }}
                    className="py-1.5 px-3 bg-slate-50 dark:bg-slate-900 text-indigo-500 font-bold text-xs rounded-xl border border-slate-200 dark:border-slate-800"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Desktop table */}
                  <div className="hidden md:block">
                    <StudentTable
                      students={filteredAndSortedStudents}
                      onEdit={handleEditTrigger}
                      onDeleteRequest={(roll) => setDeleteRequestRoll(roll)}
                      sortBy={sortBy}
                      setSortBy={setSortBy}
                      sortOrder={sortOrder}
                      setSortOrder={setSortOrder}
                    />
                  </div>

                  {/* Mobile grids */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
                    {filteredAndSortedStudents.map((student) => (
                      <StudentCard
                        key={student.rollNumber}
                        student={student}
                        onEdit={handleEditTrigger}
                        onDeleteRequest={(roll) => setDeleteRequestRoll(roll)}
                      />
                    ))}
                  </div>

                  <div className="text-right text-xs text-slate-400 font-medium">
                    Matched {filteredAndSortedStudents.length} of {students.length} student registers
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: CLASS ANALYTICS */}
          {activeTab === 'analytics' && (
            <div id="analytics-tab-view" className="space-y-6 animate-fade-in">
              <Analytics students={students} />
            </div>
          )}

          {/* TAB 4: COMPILATIONS & REPORTS */}
          {activeTab === 'reports' && (
            <div id="reports-tab-view" className="space-y-6 animate-fade-in">
              <Reports students={students} />
            </div>
          )}

          {/* TAB 5: SYSTEM SETTINGS */}
          {activeTab === 'settings' && (
            <div id="settings-tab-view" className="space-y-6 animate-fade-in">
              <Settings
                onLoadSamples={handleLoadSamples}
                onClearAll={handleClearAll}
                passingScore={passingScore}
                setPassingScore={setPassingScore}
                studentsCount={students.length}
              />
            </div>
          )}

        </main>
      </div>

      {/* ----------------------------------------------------
          STUDENT ENTRY SLIDE-OVER DRAWER MODAL
         ---------------------------------------------------- */}
      <StudentForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onAddStudent={handleAddStudent}
        onUpdateStudent={handleUpdateStudent}
        editingStudent={editingStudent}
        clearEditing={() => setEditingStudent(null)}
        existingStudents={students}
      />

      {/* ----------------------------------------------------
          DELETE CONFIRMATION DIALOG MODAL
         ---------------------------------------------------- */}
      {deleteRequestRoll && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setDeleteRequestRoll(null)} />
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700/80 shadow-2xl relative max-w-sm w-full z-10 animate-fade-in">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-rose-50 dark:bg-rose-950/40 text-rose-500 rounded-xl">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Purge Student Record?</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Are you absolutely sure you want to delete student ID{' '}
                  <span className="font-mono font-bold text-rose-500">{deleteRequestRoll}</span>? This action is irreversible.
                </p>
              </div>
            </div>

            <div className="flex gap-2 mt-5">
              <button
                onClick={() => setDeleteRequestRoll(null)}
                className="flex-1 py-2 px-3 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteRecord}
                className="flex-1 py-2 px-3 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Yes, Purge
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          TOAST ALERT BANNER MANAGER
         ---------------------------------------------------- */}
      <div id="toast-alerts-rail" className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          const isError = toast.type === 'error';
          return (
            <div
              key={toast.id}
              className="p-3.5 rounded-xl border shadow-lg backdrop-blur-md pointer-events-auto flex items-start gap-2.5 animate-fade-in relative overflow-hidden bg-white/95 dark:bg-slate-900/95 border-slate-100 dark:border-slate-800"
            >
              <div className={`absolute top-0 left-0 w-1 h-full ${isSuccess ? 'bg-emerald-500' : isError ? 'bg-rose-500' : 'bg-indigo-500'}`} />
              {isSuccess ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
              ) : isError ? (
                <XCircle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
              ) : (
                <Info className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
              )}
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 pr-4">{toast.message}</span>
              <button onClick={() => removeToast(toast.id)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 ml-auto shrink-0 cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
}
