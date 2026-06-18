import { createContext, useContext, useState, useCallback } from 'react';

// ─── Default Dashboard Tab (always present, cannot be closed) ─────────────────
const DASHBOARD_TAB = {
  id: 'dashboard',
  title: 'Dashboard',
  component: 'Dashboard',
  icon: 'LayoutDashboard',
  closable: false,
  meta: {},
};

// ─── Context ─────────────────────────────────────────────────────────────────
const TabContext = createContext(null);

export function TabProvider({ children }) {
  const [tabs, setTabs] = useState([DASHBOARD_TAB]);
  const [activeTabId, setActiveTabId] = useState('dashboard');

  // Open a tab — if it already exists, just focus it
  const openTab = useCallback(({ id, title, component, icon = 'File', meta = {}, closable = true }) => {
    setTabs((prev) => {
      const exists = prev.find((t) => t.id === id);
      if (exists) return prev;
      return [...prev, { id, title, component, icon, meta, closable }];
    });
    setActiveTabId(id);
  }, []);

  // Close a tab — focus the nearest neighbour
  const closeTab = useCallback((tabId) => {
    setTabs((prev) => {
      const idx = prev.findIndex((t) => t.id === tabId);
      if (idx === -1) return prev;
      const tab = prev[idx];
      if (!tab.closable) return prev; // guard: dashboard cannot be closed

      const next = prev.filter((t) => t.id !== tabId);

      // Update active tab
      setActiveTabId((currentActive) => {
        if (currentActive !== tabId) return currentActive;
        // Prefer the tab to the right, otherwise to the left
        const neighbour = prev[idx + 1] ?? prev[idx - 1];
        return neighbour ? neighbour.id : 'dashboard';
      });

      return next;
    });
  }, []);

  // Close all tabs except dashboard
  const closeAllTabs = useCallback(() => {
    setTabs([DASHBOARD_TAB]);
    setActiveTabId('dashboard');
  }, []);

  const switchTab = useCallback((tabId) => {
    setActiveTabId(tabId);
  }, []);

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? DASHBOARD_TAB;

  return (
    <TabContext.Provider
      value={{ tabs, activeTabId, activeTab, openTab, closeTab, closeAllTabs, switchTab }}
    >
      {children}
    </TabContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useTabs() {
  const ctx = useContext(TabContext);
  if (!ctx) throw new Error('useTabs must be used within <TabProvider>');
  return ctx;
}
