import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { WorkspaceProvider } from './contexts/WorkspaceContext';
import { TabProvider } from './contexts/TabContext';
import AppLayout from './layouts/AppLayout';
import Login from './features/auth/Login'; // ہم یہ فائل ابھی بنائیں گے

// یہ کمپوننٹ چیک کرے گا کہ یوزر لاگ ان ہے یا نہیں
function MainApp() {
  const { user } = useAuth();

  // اگر یوزر لاگ ان نہیں ہے، تو صرف لاگ ان پیج دکھائیں
  if (!user) {
    return <Login />;
  }

  // اگر لاگ ان ہے، تو ہمارا شاندار CoreEdu لے آؤٹ دکھائیں
  return (
    <WorkspaceProvider>
      <TabProvider>
        <AppLayout />
      </TabProvider>
    </WorkspaceProvider>
  );
}

// مین App فنکشن جس میں AuthProvider سب سے اوپر ہے
export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}