import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import PageHeader from './PageHeader'

export default function DashboardLayout() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen flex bg-gray-50" dir="rtl">
      {/* Sidebar */}
      <aside
        className="w-64 flex-shrink-0 flex flex-col border-l border-gray-200 shadow-lg"
        style={{ backgroundColor: '#012623' }}
      >
        <div className="p-6 border-b border-white/10">
          <img
            src="/logo.png"
            alt="شعار الجمهورية العربية السورية"
            className="h-14 w-auto mx-auto"
          />
          <p className="text-white/80 text-center text-sm mt-2">وزارة الداخلية</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <NavLink
            to="/employment-forms"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            نماذج التوظيف / الموظفين
          </NavLink>
        </nav>
        <div className="p-4 border-t border-white/10">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full px-4 py-2 text-sm text-white/80 hover:bg-white/10 rounded-lg transition-colors"
          >
            تسجيل الخروج
          </button>
        </div>
      </aside>
      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <PageHeader />
        <main className="flex-1 overflow-auto p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
