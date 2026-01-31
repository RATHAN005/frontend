import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { Homepage } from './pages/Homepage.jsx';
import { Login } from './pages/Login.jsx';
import { ForgotPassword } from './pages/ForgotPassword.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { EmployeeProfile } from './pages/EmployeeProfile.jsx';
import { EditProfile } from './pages/EditProfile.jsx';
import { Documents } from './pages/Documents.jsx';
import { EmployeeDirectory } from './pages/EmployeeDirectory.jsx';
import { EmployeeDetail } from './pages/EmployeeDetail.jsx';
import { HRManagement } from './pages/HRManagement.jsx';
import { Reports } from './pages/Reports.jsx';
import { AdminSettings } from './pages/AdminSettings.jsx';
import { Features, Pricing, SecurityPage, Roadmap, About, Careers, Blog, Contact, HelpCenter, Documentation, ApiReference, Community, Messages } from './pages/StaticPages.jsx';
import { Layout } from './components/layout/Layout.jsx';
import { Toaster } from './components/ui/sonner.jsx';

const RoleRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? <>{children}</> : <Navigate to="/login" replace />;
};

const AppRoutes = () => {
  const { user } = useAuth();
  const [darkMode, setDarkMode] = React.useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const newMode = !prev;
      localStorage.setItem('darkMode', JSON.stringify(newMode));
      return newMode;
    });
  };

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Routes>
      <Route
        path="/"
        element={user ? <Navigate to="/dashboard" replace /> : <Homepage darkMode={darkMode} toggleDarkMode={toggleDarkMode} />}
      />
      {/* Public marketing / info pages */}
      <Route path="/features" element={<Features />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/security" element={<SecurityPage />} />
      <Route path="/roadmap" element={<Roadmap />} />
      <Route path="/about" element={<About />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/help-center" element={<HelpCenter />} />
      <Route path="/documentation" element={<Documentation />} />
      <Route path="/api-reference" element={<ApiReference />} />
      <Route path="/community" element={<Community />} />
      <Route path="/messages" element={<Messages />} />

      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/hr-login" element={user ? <Navigate to="/hr-management" replace /> : <Login loginType="hr" />} />
      <Route path="/manager-login" element={user ? <Navigate to="/dashboard" replace /> : <Login loginType="manager" />} />
      <Route path="/admin-login" element={user ? <Navigate to="/dashboard" replace /> : <Login loginType="admin" />} />
      <Route path="/forgot-password" element={user ? <Navigate to="/dashboard" replace /> : <ForgotPassword />} />
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<EmployeeProfile />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/directory" element={<EmployeeDirectory />} />
        <Route path="/directory/employee/:id" element={<EmployeeDetail />} />



        <Route
          path="/hr-management"
          element={
            <RoleRoute allowedRoles={['hr', 'manager']}>
              <HRManagement />
            </RoleRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <RoleRoute allowedRoles={['manager', 'admin', 'hr']}>
              <Reports />
            </RoleRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <RoleRoute allowedRoles={['admin', 'manager', 'hr']}>
              <AdminSettings />
            </RoleRoute>
          }
        />
      </Route>
      <Route path="*" element={user ? <Navigate to="/dashboard" replace /> : <Navigate to="/" replace />} />
    </Routes>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster />
      </AuthProvider>
    </BrowserRouter>
  );
}
