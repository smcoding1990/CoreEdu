import TopHeader from './TopHeader';
import SubNavigationBar from './SubNavigationBar';
import TabBar from './TabBar';
import { useTabs } from '../contexts/TabContext';
import TabContentRenderer from '../components/TabContentRenderer';

export default function AppLayout() {
  const { activeTab } = useTabs();

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
      {/* ── Top Navigation Shell ── */}
      <TopHeader />
      <SubNavigationBar />
      <TabBar />

      {/* ── Active Tab Content ── */}
      <main className="flex-1 overflow-hidden">
        <TabContentRenderer activeTab={activeTab} />
      </main>
    </div>
  );
}
