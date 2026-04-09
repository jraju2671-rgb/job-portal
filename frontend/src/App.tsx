import React from 'react'
import './App.css'
import LOGO from './assets/image.png'
import { Link, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Dashboard from './pages/dashboard'
import Applications from './pages/Applications'
import SavedJobs from './pages/SavedJobs'
import Profiles from './pages/Profiles'
import Login from './pages/login'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return user ? children : <Navigate to="/login" />;
}

function AppContent() {
  const location = useLocation();
  const { user, logout } = useAuth();
  
  return (
    <div className='app'>
      {/* sidebar */}
      <div className='sidebar'>
        <img className='logo' src={LOGO} alt="" />
        <Link to='/dashboard' className='link'>
          <h1 className='title'>Beacon Careers</h1>
        </Link>
        <div className='content'>
          {user && (
            <>
              <Link to='/dashboard' className='link'>
                <button className='dashboard'>Dashboard</button>  
              </Link>
              <Link to='/applications' className='link'>
                <button className='dashboard'>My Applications</button>
              </Link>
              <Link to='/saved' className='link'>
                <button className='dashboard'>Saved Jobs</button>
              </Link>
              <Link to='/profiles' className='link'>
                <button className='dashboard'>Profiles</button>
              </Link>
              <button className='login' onClick={logout}>Logout</button>
            </>
          )}
          {!user && location.pathname !== '/login' && (
            <Link to='/login' className='link'>
              <button className='login'>Login</button>
            </Link>
          )}
        </div>  
      </div>

      {/* main content area */}
      <div className='page-container'>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path='/applications' element={<ProtectedRoute><Applications /></ProtectedRoute>} />
          <Route path='/saved' element={<ProtectedRoute><SavedJobs /></ProtectedRoute>} />
          <Route path='/profiles' element={<ProtectedRoute><Profiles /></ProtectedRoute>} />
          <Route path='/' element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
      
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
