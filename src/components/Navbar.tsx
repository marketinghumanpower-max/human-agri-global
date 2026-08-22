import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'

export const Navbar = () => {
  const { t } = useTranslation('common')
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { path: '/', label: t('home') },
    { path: '/about', label: t('about') },
    { path: '/products', label: t('products') },
    { path: '/markets', label: t('markets') },
    { path: '/news', label: t('news') },
    { path: '/contact', label: t('contact') },
  ]

  return (
    <nav
      className="fixed top-0 w-full h-[78px] z-50 bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80"
      id="main-nav"
    >
      <div className="flex justify-between items-center px-6 md:px-[48px] max-w-[1280px] mx-auto w-full h-full">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 text-[20px] md:text-[23px] font-black text-[#00b14f] hover:opacity-90 transition-opacity tracking-tight"
        >
          <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#00b14f] to-emerald-400 flex items-center justify-center text-white text-base font-black shadow-md shadow-[#00b14f]/30">
            H
          </span>
          <span>{t('brand')}</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-[8px] lg:gap-[16px]">
          {navLinks.map((link) => {
            const isActive =
              location.pathname === link.path ||
              (link.path === '/about' && (location.pathname === '/about' || location.pathname === '/ve-chung-toi')) ||
              (link.path === '/products' && (location.pathname === '/products' || location.pathname === '/san-pham')) ||
              (link.path === '/markets' && (location.pathname === '/markets' || location.pathname === '/thi-truong')) ||
              (link.path === '/news' && (location.pathname === '/news' || location.pathname === '/tin-tuc')) ||
              (link.path === '/contact' && (location.pathname === '/contact' || location.pathname === '/lien-he')) ||
              (link.path === '/' && location.pathname === '/')

            if (link.path.startsWith('/#')) {
              return (
                <a
                  key={link.label}
                  href={link.path}
                  className="text-[13px] lg:text-[14px] font-extrabold px-3.5 py-2 rounded-xl transition-all duration-200 text-slate-800 hover:text-[#00b14f] hover:bg-slate-50"
                >
                  {link.label}
                </a>
              )
            }

            return (
              <Link
                key={link.label}
                to={link.path}
                className={`text-[13px] lg:text-[14px] font-extrabold px-3.5 py-2 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-emerald-50 text-[#00b14f]'
                    : 'text-slate-800 hover:text-[#00b14f] hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-[16px]">
          <LanguageSwitcher />
          <Link
            to="/lien-he"
            className="bg-[#00b14f] hover:bg-[#008a3e] text-white text-[13px] lg:text-[14px] font-extrabold h-[46px] px-[24px] rounded-full shadow-[0_8px_22px_rgba(15,169,88,0.16)] hover:translate-y-[-2px] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{t('contactCoop')}</span>
            <span className="w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center text-[10px]">
              →
            </span>
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
          className="md:hidden text-[#00b14f] p-2 cursor-pointer focus:outline-none"
        >
          <span className="material-symbols-outlined text-[28px]">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-6 flex flex-col gap-3 shadow-xl animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => {
            if (link.path.startsWith('/#')) {
              return (
                <a
                  key={link.label}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[15px] font-extrabold text-slate-800 hover:text-[#00b14f] py-2 px-3 rounded-xl hover:bg-emerald-50 transition-colors"
                >
                  {link.label}
                </a>
              )
            }
            return (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-extrabold text-slate-800 hover:text-[#00b14f] py-2 px-3 rounded-xl hover:bg-emerald-50 transition-colors"
              >
                {link.label}
              </Link>
            )
          })}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <LanguageSwitcher />
            <a
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-[#00b14f] text-white text-[13px] font-black px-5 py-2.5 rounded-full shadow-md shadow-[#00b14f]/30"
            >
              {t('contactCoop')}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
