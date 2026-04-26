import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';

// Import des pages avec lazy loading
const Home = React.lazy(() => import('./pages/Home'));
const Explorer = React.lazy(() => import('./pages/Explorer'));
const TreeView = React.lazy(() => import('./pages/TreeView'));
const PersonDetail = React.lazy(() => import('./pages/PersonDetail'));
const Login = React.lazy(() => import('./pages/Login'));
const Register = React.lazy(() => import('./pages/Register'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-warm-50 flex flex-col">
          <Navbar />
          
          <main className="flex-1">
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explorer" element={<Explorer />} />
                <Route path="/tree" element={<TreeView />} />
                <Route path="/person/:id" element={<PersonDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />
          
          {/* Toast notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1B4332',
                color: '#FAF8F3',
                fontFamily: 'Inter, sans-serif'
              },
              success: {
                style: {
                  background: '#16a34a',
                }
              },
              error: {
                style: {
                  background: '#dc2626',
                }
              }
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
