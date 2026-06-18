import * as LucideIcons from 'lucide-react';
import { useWorkspace } from '../contexts/WorkspaceContext';
import { useTabs } from '../contexts/TabContext';

export default function SubNavigationBar() {
  const { activeWorkspace } = useWorkspace();
  const { openTab, activeTabId } = useTabs();

  if (!activeWorkspace) return null;

  const handleNavClick = (navItem) => {
    openTab({
      id: navItem.id,
      title: navItem.label,
      component: navItem.id
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(''),
      icon: navItem.icon,
    });
  };

  return (
    <div className="h-10 bg-white border-b border-gray-200 flex items-center px-5 gap-1 shrink-0 z-20">
      <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mr-3 shrink-0">
        {activeWorkspace.label}
      </span>

      <div className="flex items-center gap-0.5 overflow-x-auto scrollbar-none">
        {activeWorkspace.navItems.map((item) => {
          const Icon = LucideIcons[item.icon] ?? LucideIcons.File;
          const isActive = activeTabId === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item)}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all duration-150 shrink-0
                ${isActive
                  ? 'bg-violet-50 text-violet-700'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
                }
              `}
            >
              <Icon size={13} />
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
