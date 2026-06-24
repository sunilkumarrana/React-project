import React, { useState } from 'react';
import { FileSpreadsheet, Download, ShieldCheck, Trophy, Sparkles, TrendingUp, HelpCircle } from 'lucide-react';
import { Student } from '../types';

interface ReportsProps {
  students: Student[];
}

export default function Reports({ students }: ReportsProps) {
  const [downloading, setDownloading] = useState<string | null>(null);

  const triggerDownload = (format: 'json' | 'csv') => {
    setDownloading(format);
    setTimeout(() => {
      let dataStr = '';
      if (format === 'json') {
        dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(students, null, 2));
      } else {
        const csvRows = [
          ['Roll Number', 'Student Name', 'Marks Obtained', 'Status'],
          ...students.map((s) => [s.rollNumber, s.name, s.marks, s.marks >= 40 ? 'PASS' : 'FAIL'])
        ];
        dataStr = "data:text/csv;charset=utf-8," + encodeURIComponent(csvRows.map(e => e.join(",")).join("\n"));
      }
      
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `student_registry_report.${format}`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      setDownloading(null);
    }, 600);
  };

  const topStudents = [...students].sort((a, b) => b.marks - a.marks).slice(0, 3);
  const passCount = students.filter(s => s.marks >= 40).length;
  const failCount = students.length - passCount;

  return (
    <div id="reports-section" className="grid grid-cols-1 md:grid-cols-12 gap-6">
      
      {/* Export Card */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 rounded-2xl shadow-sm p-6 md:col-span-6 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-indigo-500" />
            Roster Compilation & Exports
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Compile active records and generate secure raw exports instantly in your requested local system format.
          </p>
        </div>

        <div className="space-y-3.5">
          <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Raw Data JSON Dump</span>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">Perfect for program database migration imports</p>
            </div>
            <button
              id="export-json-btn"
              onClick={() => triggerDownload('json')}
              className="py-1.5 px-3 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-bold text-[11px] rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-indigo-500" />
              {downloading === 'json' ? 'Generating...' : 'Export JSON'}
            </button>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Standard CSV Spreadsheet</span>
              <p className="text-[10px] text-slate-400 dark:text-slate-500">Compatible with Microsoft Excel, Sheets, or Numbers</p>
            </div>
            <button
              id="export-csv-btn"
              onClick={() => triggerDownload('csv')}
              className="py-1.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {downloading === 'csv' ? 'Compiling...' : 'Export CSV'}
            </button>
          </div>
        </div>
      </div>

      {/* Honor Roll Card */}
      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 rounded-2xl shadow-sm p-6 md:col-span-6 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-500" />
            Class Honor Roll
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Top academic score leaders in the current active student registry roster.
          </p>
        </div>

        {topStudents.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">No student records to compile honor roll.</p>
        ) : (
          <div className="space-y-3">
            {topStudents.map((s, idx) => (
              <div
                key={s.rollNumber}
                className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-800"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black ${
                    idx === 0 ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400' :
                    idx === 1 ? 'bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400' :
                    'bg-orange-100 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400'
                  }`}>
                    {idx + 1}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{s.name}</span>
                    <p className="text-[10px] font-mono text-slate-400">{s.rollNumber}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">{s.marks} Marks</span>
                  <p className="text-[10px] text-emerald-500 font-bold">PASS</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
