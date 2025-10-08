import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { auth } from './lib/auth'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { PatientForm } from './pages/PatientForm'
import { AppointmentForm } from './pages/AppointmentForm'
import { Sidebar } from './components/layout/Sidebar'
import { Header } from './components/layout/Header'
import { Toaster } from "./components/ui/sonner";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  return auth.isAuthenticated() ? <>{children}</> : <Navigate to="/login" />
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="flex h-screen bg-gray-50">
                <div className="w-64 flex-shrink-0">
                  <Sidebar />
                </div>
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Header />
                  <main className="flex-1 overflow-auto p-6">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/patients" element={<PatientForm />} />
                      <Route
                        path="/appointments/new"
                        element={<AppointmentForm />}
                      />
                    </Routes>
                  </main>
                </div>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
      <Toaster position="top-right" richColors theme="light" />
    </Router>
  );
}

export default App