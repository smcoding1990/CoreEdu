import { lazy, Suspense } from 'react';

// ─── Lazy-loaded feature components ──────────────────────────────────────────
const componentMap = {
  Dashboard:    lazy(() => import('../features/dashboard/Dashboard')),
  StudentList:  lazy(() => import('../features/students/StudentList')),
  StudentProfile: lazy(() => import('../features/students/StudentProfile')),
  // Placeholder for other modules
};

// Generic "Coming Soon" placeholder for unbuilt modules
function ComingSoon({ title }) {
  return (
    <div className="h-full flex flex-col items-center justify-center gap-3 text-gray-400">
      <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center">
        <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-xs text-gray-400">This module is coming soon.</p>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="h-full flex items-center justify-center">
      <div className="w-6 h-6 rounded-full border-2 border-violet-200 border-t-violet-500 animate-spin" />
    </div>
  );
}

export default function TabContentRenderer({ activeTab }) {
  if (!activeTab) return null;

  const Component = componentMap[activeTab.component];

  return (
    <div className="h-full overflow-auto">
      {Component ? (
        <Suspense fallback={<LoadingSpinner />}>
          <Component meta={activeTab.meta} />
        </Suspense>
      ) : (
        <ComingSoon title={activeTab.title} />
      )}
    </div>
  );
}
