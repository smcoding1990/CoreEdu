import { useState, useEffect } from 'react';
import { Command } from 'lucide-react';
import { useWorkspace, WORKSPACES } from '../contexts/WorkspaceContext';
import CommandPalette from '../components/CommandPalette';

export default function TopHeader() {
  const { activeWorkspaceId, switchWorkspace } = useWorkspace();
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  // Global Ctrl+K listener
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const workspaceColors = {
    academic: 'text-violet-600 border-violet-500',
    finance:  'text-emerald-600 border-emerald-500',
    hr:       'text-orange-600 border-orange-500',
    admin:    'text-slate-700 border-slate-600',
  };

  const workspaceHovers = {
    academic: 'hover:text-violet-600 hover:border-violet-400',
    finance:  'hover:text-emerald-600 hover:border-emerald-400',
    hr:       'hover:text-orange-600 hover:border-orange-400',
    admin:    'hover:text-slate-700 hover:border-slate-500',
  };

  return (
    <>
      <header className="h-14 bg-white border-b border-gray-200 flex items-center px-5 gap-6 shrink-0 z-30">
        {/* ── Logo ── */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-sm leading-none">C</span>
          </div>
          <span className="font-semibold text-gray-900 text-sm tracking-tight">
            Core<span className="text-violet-600">Edu</span>
          </span>
        </div>

        {/* ── Divider ── */}
        <div className="h-5 w-px bg-gray-200 shrink-0" />

        {/* ── Workspace Links ── */}
        <nav className="flex items-center gap-1 flex-1">
          {Object.values(WORKSPACES).map((ws) => {
            const isActive = activeWorkspaceId === ws.id;
            return (
              <button
                key={ws.id}
                onClick={() => switchWorkspace(ws.id)}
                className={`
                  relative px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-150
                  ${isActive
                    ? `bg-violet-50 text-violet-700 ${workspaceColors[ws.id]}`
                    : `text-gray-500 hover:text-gray-800 hover:bg-gray-100`
                  }
                `}
              >
                {ws.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full h-0.5 w-4 bg-violet-500 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* ── Command Palette Trigger ── */}
        <button
          onClick={() => setIsPaletteOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 text-xs text-gray-500 bg-gray-50 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-100 transition-all duration-150 shrink-0 group"
        >
          <Command size={13} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
          <span>Quick search…</span>
          <div className="flex items-center gap-0.5 ml-1">
            <kbd className="text-[10px] bg-white border border-gray-200 rounded px-1 py-0.5 font-mono text-gray-400">Ctrl</kbd>
            <kbd className="text-[10px] bg-white border border-gray-200 rounded px-1 py-0.5 font-mono text-gray-400">K</kbd>
          </div>
        </button>

        {/* ── User Avatar ── */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-violet-300 hover:ring-offset-1 transition-all">
            <span className="text-white text-xs font-semibold">SA</span>
          </div>
        </div>
      </header>

      <CommandPalette isOpen={isPaletteOpen} onClose={() => setIsPaletteOpen(false)} />
    </>
  );
}
