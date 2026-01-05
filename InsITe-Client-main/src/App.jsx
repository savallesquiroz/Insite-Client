import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/index.css';
import { AuthProvider } from './contexts/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import CreateTicketPage from './pages/CreateTicketPage';
import TicketsPage from './pages/TicketsPage';
import ITAMPage from './pages/ITAM/ITAMPage';
import MyAssetsPage from './pages/MyAssetsPage';
import AssetsPage from './pages/AssetsPage';
import UnauthorizedPage from "./pages/UnauthorizedPage";
import TicketDetailPage from './pages/TicketDetailPage';
import ProfilePage from './pages/ProfilePage';
import ManageUsersPage from './pages/ManageUsersPage';
import ProtectedRoute from './components/ProtectedRoute';

// Helper function for wrapping protected routes
const withProtected = (element, roles) => (
  <ProtectedRoute roles={roles}>{element}</ProtectedRoute>
);

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<LoginPage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            
            {/* Protected Routes - All Users */}
            <Route path="/dashboard" element={withProtected(<DashboardPage />)} />
            
            {/* Ticket Routes - IMPORTANT: More specific routes MUST come first */}
            <Route path="/tickets/new" element={withProtected(<CreateTicketPage />)} />
            <Route path="/tickets/:ticketId" element={withProtected(<TicketDetailPage />)} />
            <Route path="/tickets" element={withProtected(<TicketsPage />)} />
            
            <Route path="/profile" element={withProtected(<ProfilePage />)} />
            
            {/* Asset Routes - Role-based */}
            <Route path="/assets/my-assets" element={withProtected(<MyAssetsPage />, ['EndUser'])} />
            <Route path="/assets" element={withProtected(<AssetsPage />, ['Technician', 'Admin'])} />
            
            {/* Admin Routes */}
            <Route path="/users" element={withProtected(<ManageUsersPage />, ['Admin'])} />
            
            {/* Legacy ITAM route - redirects to assets page */}
            <Route path="/itam" element={withProtected(<ITAMPage />, ['Technician', 'Admin'])} />
            
            {/* Fallback route - redirect to dashboard if logged in, otherwise login */}
            <Route path="*" element={<LoginPage />} />
          </Routes>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}
