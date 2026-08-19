import { Outlet, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { useUIStore } from '@/stores/uiStore'

export const MainLayout = () => {
  const { t } = useTranslation()
  const theme = useUIStore((state) => state.theme)
  const toggleTheme = useUIStore((state) => state.toggleTheme)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          <Link to="/" className="text-xl font-bold tracking-tight text-indigo-600">
            Human Agri Global
          </Link>

          <nav className="flex items-center gap-4">
            <Link
              to="/"
              className="hover:text-indigo-600 transition-colors text-slate-600 font-medium text-sm"
            >
              {t('common:home')}
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="px-3 py-1 text-xs font-semibold rounded-md border border-slate-300 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            <LanguageSwitcher />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 px-6 py-4">
        <div className="max-w-7xl w-full mx-auto text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Human Agri Global. {t('common:copyright')}
        </div>
      </footer>
    </div>
  )
}
