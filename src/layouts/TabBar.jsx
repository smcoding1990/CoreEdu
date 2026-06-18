import * as LucideIcons from 'lucide-react';
import { X, LayoutDashboard } from 'lucide-react';
import { useTabs } from '../contexts/TabContext';

export default function TabBar() {
  const { tabs, activeTabId, switchTab, closeTab } = useTabs();

  return (
    <div className="h-10 bg-gray-50 border-b border-gray-200 flex items-end px-3 gap-0.5 overflow-x-auto scrollbar-none shrink-0 z-20">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId;
        const Icon = LucideIcons[tab.icon] ?? LucideIcons.File;

        return (
          <div
            key={tab.id}
            className={`
              group relative flex items-center gap-2 px-3 h-8 rounded-t-lg text-xs font-medium cursor-pointer
              select-none whitespace-nowrap transition-all duration-150 shrink-0
              ${isActive
                ? 'bg-white text-gray-800 border border-b-white border-gray-200 shadow-sm -mb-px'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
              }
            `}
            onClick={() => switchTab(tab.id)}
          >
            <Icon size={12} className={isActive ? 'text-violet-500' : 'text-gray-400'} />
            <span className="max-w-[120px] truncate">{tab.title}</span>

            {tab.closable && (
              <button
                onClick={(e) => { e.stopPropagation(); closeTab(tab.id); }}
                className={`
                  ml-0.5 rounded-full p-0.5 transition-all duration-150
                  ${isActive
                    ? 'text-gray-400 hover:text-gray-700 hover:bg-gray-100 opacity-100'
                    : 'text-gray-300 hover:text-gray-500 hover:bg-gray-200 opacity-0 group-hover:opacity-100'
                  }
                `}
                aria-label={`Close ${tab.title}`}
              >
                <X size={10} />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
