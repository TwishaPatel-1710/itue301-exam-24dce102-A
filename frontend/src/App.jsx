import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import BookParcelPage from './pages/BookParcelPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import MyParcelsPage from './pages/MyParcelsPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

const AgentPanel = lazy(() => import('./pages/AgentPanel.jsx'))

function App() {
  return (
    <div className="site-shell">
      <NavBar />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/book"
          element={
            <ProtectedRoute>
              <BookParcelPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-parcels"
          element={
            <ProtectedRoute>
              <MyParcelsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/agent"
          element={
            <ProtectedRoute requiredRole="agent">
              <Suspense fallback={<p>Loading agent tools...</p>}>
                <AgentPanel />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="site-footer">
        <span>SwiftParcel</span>
        <span>Thoughtful delivery, every time.</span>
      </footer>
    </div>
  )
}

export default App
