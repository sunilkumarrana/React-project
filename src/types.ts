export interface Student {
  rollNumber: string;
  name: string;
  marks: number;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export type SidebarTab = 'dashboard' | 'students' | 'analytics' | 'reports' | 'settings';
