import { useState, useEffect, useRef } from 'react';
import { Search, Command, X } from 'lucide-react';
import { useWorkspace, WORKSPACES } from '../contexts/WorkspaceContext';
import { useTabs } from '../contexts/TabContext';

const ALL_COMMANDS = [
  { id: 'students-list',   label: 'Students List',     category: 'Academic',  component: 'StudentList',   icon: 'Users'          },
  { id: 'teachers-list',   label: 'Teachers List',     category: 'Academic',  component: 'TeacherList',   icon: 'GraduationCap'  },
  { id: 'classes-list',    label: 'Classes',           category: 'Academic',  component: 'ClassList',     icon: 'BookOpen'       },
  { id: 'timetable',       label: 'Timetable',         category: 'Academic',  component: 'Timetable',     icon: 'CalendarDays'   },
  { id: 'fee-collection',  label: 'Fee Collection',    category: 'Finance',   component: 'FeeCollection', icon: 'Wallet'         },
  { id: 'payroll',         label: 'Payroll',           category: 'Finance',   component: 'Payroll',       icon: 'Banknote'       },
  { id: 'staff-list',      label: 'Staff',             category: 'HR',        component: 'StaffList',     icon: 'Users'          },
  { id: 'settings',        label: 'Settings',          category: 'Admin',     component: 'Settings',      icon: 'Settings'       },
  { id: 'roles',           label: 'Roles & Access',    category: 'Admin',     component: 'RolesAccess',   icon: 'ShieldCheck'    },
];

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const { switchWorkspace } = useWorkspace();
  const { openTab } = useTabs();
  const inputRef = useRef(null);

  const filtered = ALL_COMMANDS.filter((c) =>
    `${c.label} ${c.category}`.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => { setSelectedIdx(0); }, [query]);

  const execute = (cmd) => {
    const wsId = cmd.category.toLowerCase();
    if (WORKSPACES[wsId]) switchWorkspace(wsId);
    openTab({ id: cmd.id, title: cmd.label, component: cmd.component, icon: cmd.icon });
    onClose();
  };

  const handleKey = (e) => {
    if (e.key === 'ArrowDown')  { e.preventDefault(); setSelectedIdx((i) => Math.min(i + 1, filtered.length - 1)); }
    if (e.key === 'ArrowUp')    { e.preventDefault(); setSelectedIdx((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Enter')      { if (filtered[selectedIdx]) execute(filtered[selectedIdx]); }
    if (e.key === 'Escape')     { onClose(); }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-100">
          <Search size={18} className="text-gray-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Search modules, students, settings…"
            className="flex-1 text-sm text-gray-800 placeholder-gray-400 bg-transparent outline-none"
          />
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-72 overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <p className="text-center text-xs text-gray-400 py-8">No results found</p>
          ) : (
            filtered.map((cmd, idx) => (
              <button
                key={cmd.id}
                onClick={() => execute(cmd)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                  idx === selectedIdx ? 'bg-violet-50 text-violet-700' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                  idx === selectedIdx ? 'bg-violet-100 text-violet-600' : 'bg-gray-100 text-gray-500'
                }`}>
                  {cmd.category}
                </span>
                <span className="text-sm font-medium">{cmd.label}</span>
              </button>
            ))
          )}
        </div>

        {/* Footer hint */}
        <div className="border-t border-gray-100 px-4 py-2 flex items-center gap-4 text-[11px] text-gray-400">
          <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500 font-mono">↑↓</kbd> navigate</span>
          <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500 font-mono">↵</kbd> open</span>
          <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-500 font-mono">esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}
