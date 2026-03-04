import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/Login'
import DashboardLayout from './components/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'
import EmploymentFormsPage from './pages/EmploymentForms'
import EmploymentFormCreatePage from './pages/EmploymentFormCreate'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      {/* صفحة تعبئة النموذج عامة - لا تتطلب تسجيل الدخول */}
      <Route path="/employment-form" element={<EmploymentFormCreatePage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/employment-forms" replace />} />
        <Route path="employment-forms" element={<EmploymentFormsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
