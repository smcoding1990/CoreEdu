import { createContext, useContext, useState } from 'react';

// ─── Workspace Definitions ───────────────────────────────────────────────────
export const WORKSPACES = {
  academic: {
    id: 'academic',
    label: 'Academic',
    color: 'from-violet-500 to-indigo-500',
    accent: 'violet',
    navItems: [
      { id: 'students-list',   label: 'Students',    icon: 'Users'         },
      { id: 'teachers-list',   label: 'Teachers',    icon: 'GraduationCap' },
      { id: 'classes-list',    label: 'Classes',     icon: 'BookOpen'      },
      { id: 'subjects-list',   label: 'Subjects',    icon: 'Library'       },
      { id: 'timetable',       label: 'Timetable',   icon: 'CalendarDays'  },
      { id: 'attendance',      label: 'Attendance',  icon: 'ClipboardCheck'},
      { id: 'exams',           label: 'Exams',       icon: 'FileText'      },
    ],
  },
  finance: {
    id: 'finance',
    label: 'Finance',
    color: 'from-emerald-500 to-teal-500',
    accent: 'emerald',
    navItems: [
      { id: 'fee-collection',  label: 'Fee Collection', icon: 'Wallet'     },
      { id: 'invoices',        label: 'Invoices',        icon: 'Receipt'   },
      { id: 'expenses',        label: 'Expenses',        icon: 'TrendingDown'},
      { id: 'payroll',         label: 'Payroll',         icon: 'Banknote'  },
      { id: 'reports',         label: 'Reports',         icon: 'BarChart2' },
    ],
  },
  hr: {
    id: 'hr',
    label: 'HR',
    color: 'from-orange-500 to-rose-500',
    accent: 'orange',
    navItems: [
      { id: 'staff-list',      label: 'Staff',           icon: 'Users'     },
      { id: 'departments',     label: 'Departments',     icon: 'Building2' },
      { id: 'leave-requests',  label: 'Leave Requests',  icon: 'CalendarOff'},
      { id: 'performance',     label: 'Performance',     icon: 'Star'      },
    ],
  },
  admin: {
    id: 'admin',
    label: 'Admin',
    color: 'from-slate-600 to-slate-800',
    accent: 'slate',
    navItems: [
      { id: 'settings',        label: 'Settings',        icon: 'Settings'  },
      { id: 'roles',           label: 'Roles & Access',  icon: 'ShieldCheck'},
      { id: 'announcements',   label: 'Announcements',   icon: 'Megaphone' },
      { id: 'audit-log',       label: 'Audit Log',       icon: 'ScrollText'},
    ],
  },
};

// ─── Context ─────────────────────────────────────────────────────────────────
const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [activeWorkspaceId, setActiveWorkspaceId] = useState('academic');

  const activeWorkspace = WORKSPACES[activeWorkspaceId];

  const switchWorkspace = (workspaceId) => {
    if (WORKSPACES[workspaceId]) {
      setActiveWorkspaceId(workspaceId);
    }
  };

  return (
    <WorkspaceContext.Provider
      value={{ activeWorkspace, activeWorkspaceId, switchWorkspace, WORKSPACES }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within <WorkspaceProvider>');
  return ctx;
}
