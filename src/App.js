import './assets/css/App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from './layouts/auth';
import AdminLayout from './layouts/admin';
import PublicHome from './views/public/home';
import { ChakraProvider } from '@chakra-ui/react';
import initialTheme from './theme/theme';
import { useState } from 'react';
import { AuthProvider } from 'contexts/AuthContext';
import { ComplaintsProvider } from 'contexts/ComplaintsContext';
import { LanguageProvider } from 'contexts/LanguageContext';
import { UserActivityProvider } from 'contexts/UserActivityContext';
import ProtectedRoute from 'components/auth/ProtectedRoute';
import { useAuth } from 'contexts/AuthContext';

function RootRedirect() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  return (
    <Navigate
      to={isAuthenticated ? '/admin/complaint-form' : '/home'}
      replace
    />
  );
}

function WorkspaceRoutes({ currentTheme, setCurrentTheme }) {
  const { user } = useAuth();
  return (
    <UserActivityProvider key={user?.uid ?? 'signed-out'}>
      <ComplaintsProvider>
        <Routes>
          <Route path="home" element={<PublicHome />} />
          <Route path="feedback/:workspaceId" element={<PublicHome />} />
          <Route path="auth/*" element={<AuthLayout />} />
          <Route
            path="admin/*"
            element={
              <ProtectedRoute>
                <AdminLayout
                  theme={currentTheme}
                  setTheme={setCurrentTheme}
                />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<RootRedirect />} />
          <Route path="*" element={<RootRedirect />} />
        </Routes>
      </ComplaintsProvider>
    </UserActivityProvider>
  );
}

export default function Main() {
  const [currentTheme, setCurrentTheme] = useState(initialTheme);
  return (
    <ChakraProvider theme={currentTheme}>
      <LanguageProvider>
        <AuthProvider>
          <WorkspaceRoutes currentTheme={currentTheme} setCurrentTheme={setCurrentTheme} />
        </AuthProvider>
      </LanguageProvider>
    </ChakraProvider>
  );
}
