import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import './i18n/config';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-20 text-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  return children;
};

const App = () => {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/complaints" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/admin/login" element={<Login />} />
          </Routes>
        </div>
        <footer className="bg-primary-dark text-white py-12 border-t border-white/10">
          <div className="container text-center">
            <h3 className="text-white text-2xl mb-4 italic">"Kisan Ka Adhikaar, Desh Ka Aadhar"</h3>
            <p className="text-white/60 text-sm">© 2026 Farmers' Rights Portal | Developed with care for rural India.</p>
          </div>
        </footer>
      </div>
    </AuthProvider>
  );
};

export default App;
