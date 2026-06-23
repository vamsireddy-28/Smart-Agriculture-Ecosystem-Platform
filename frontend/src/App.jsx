import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import FarmersPage from './pages/FarmersPage';
import CropsPage from './pages/CropsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AiDashboard from './pages/AiDashboard';
import UsersPage from './pages/UsersPage';
import { jwtDecode } from 'jwt-decode';

// Protected Route Component
const ProtectedRoute = ({ children, token }) => {
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      try {
        const decoded = jwtDecode(storedToken);
        setUserRole(decoded.role);
      } catch (e) {
        console.error('Invalid token');
      }
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUserRole(null);
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar token={token} userRole={userRole} onLogout={handleLogout} />
        <main>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage setToken={setToken} />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute token={token}><Dashboard /></ProtectedRoute>} />
            <Route path="/farmers" element={<ProtectedRoute token={token}><FarmersPage token={token} userRole={userRole} /></ProtectedRoute>} />
            <Route path="/crops" element={<ProtectedRoute token={token}><CropsPage token={token} userRole={userRole} /></ProtectedRoute>} />
            <Route path="/ai" element={<ProtectedRoute token={token}><AiDashboard /></ProtectedRoute>} />
            <Route path="/users" element={<ProtectedRoute token={token}><UsersPage token={token} userRole={userRole} /></ProtectedRoute>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
