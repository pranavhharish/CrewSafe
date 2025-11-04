import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { ProtectedRoute, getRoleBasedDashboard } from './routes';

// Pages
import Login from './pages/Login';
import CrewDashboard from './pages/crew/CrewDashboard';
import PreFlightCheckout from './pages/crew/PreFlightCheckout';
import MySchedule from './pages/crew/MySchedule';
import PostFlightCheckPage from './pages/crew/PostFlightCheckPage';
import Health from './pages/crew/Health';
import AlertsPage from './pages/crew/AlertsPage';
import ReportsPage from './pages/crew/ReportsPage';
import ProfilePage from './pages/crew/ProfilePage';
import InFlightAlertsPage from './pages/crew/InFlightAlertsPage';
import ManagerDashboard from './pages/manager/ManagerDashboard';
import CrewProfilesPage from './pages/manager/CrewProfilesPage';
import RosterPage from './pages/manager/RosterPage';
import AnalyticsPage from './pages/manager/AnalyticsPage';
import AlertManagementPage from './pages/manager/AlertManagementPage';
import ManagerAlertsPage from './pages/manager/AlertsPage';

// Layout
import Layout from './components/layout/Layout';
import { Heart, Calendar, Zap, BarChart3, Users, AlertCircle, FileText, User, CheckCircle } from 'lucide-react';

const App: React.FC = () => {
  const { isAuthenticated, user, checkAuth, logout } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, []);

  const crewNavItems = [
    { label: 'Dashboard', href: '/crew/dashboard', icon: <Zap size={20} /> },
    { label: 'Schedule', href: '/crew/schedule', icon: <Calendar size={20} /> },
    { label: 'Post-Flight Check', href: '/crew/post-flight', icon: <CheckCircle size={20} /> },
    { label: 'Health', href: '/crew/health', icon: <Heart size={20} /> },
    { label: 'Alerts', href: '/crew/alerts', icon: <AlertCircle size={20} /> },
    { label: 'In-Flight Monitor', href: '/crew/in-flight-alerts', icon: <AlertCircle size={20} /> },
    { label: 'Reports', href: '/crew/reports', icon: <FileText size={20} /> },
    { label: 'Profile', href: '/crew/profile', icon: <User size={20} /> },
  ];

  const managerNavItems = [
    { label: 'Dashboard', href: '/manager/dashboard', icon: <BarChart3 size={20} /> },
    { label: 'Crew', href: '/manager/crew', icon: <Users size={20} /> },
    { label: 'Roster', href: '/manager/roster', icon: <Calendar size={20} /> },
    { label: 'Analytics', href: '/manager/analytics', icon: <BarChart3 size={20} /> },
    { label: 'In-Flight Alerts', href: '/manager/alerts-live', icon: <AlertCircle size={20} /> },
    { label: 'Alerts', href: '/manager/alerts', icon: <AlertCircle size={20} /> },
  ];

  const crewBottomNavItems = [
    { label: 'Dashboard', href: '/crew/dashboard', icon: '📊' },
    { label: 'Schedule', href: '/crew/schedule', icon: '📅' },
    { label: 'Health', href: '/crew/health', icon: '❤️' },
    { label: 'Alerts', href: '/crew/alerts', icon: '⚠️' },
  ];

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />

        {/* Root redirect */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to={getRoleBasedDashboard(user?.role || 'pilot')} replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Crew routes */}
        <Route
          path="/crew/*"
          element={
            <ProtectedRoute requiredRole="pilot">
              <Layout
                sidebarItems={crewNavItems}
                bottomNavItems={crewBottomNavItems}
                headerTitle="CrewSafe"
                onLogout={logout}
                userName={user?.name}
              >
                <Routes>
                  <Route path="dashboard" element={<CrewDashboard />} />
                  <Route path="schedule" element={<MySchedule />} />
                  <Route path="post-flight" element={<PostFlightCheckPage />} />
                  <Route path="health" element={<Health />} />
                  <Route path="alerts" element={<AlertsPage />} />
                  <Route path="in-flight-alerts" element={<InFlightAlertsPage />} />
                  <Route path="reports" element={<ReportsPage />} />
                  <Route path="profile" element={<ProfilePage />} />
                  <Route path="checkout/:flightNumber" element={<PreFlightCheckout />} />
                  <Route path="*" element={<Navigate to="/crew/dashboard" replace />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Manager routes */}
        <Route
          path="/manager/*"
          element={
            <ProtectedRoute requiredRole="manager">
              <Layout
                sidebarItems={managerNavItems}
                headerTitle="CrewSafe - Manager"
                onLogout={logout}
                userName={user?.name}
                showBottomNav={false}
              >
                <Routes>
                  <Route path="dashboard" element={<ManagerDashboard />} />
                  <Route path="crew" element={<CrewProfilesPage />} />
                  <Route path="roster" element={<RosterPage />} />
                  <Route path="analytics" element={<AnalyticsPage />} />
                  <Route path="alerts-live" element={<AlertManagementPage />} />
                  <Route path="alerts" element={<ManagerAlertsPage />} />
                  <Route path="*" element={<Navigate to="/manager/dashboard" replace />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
