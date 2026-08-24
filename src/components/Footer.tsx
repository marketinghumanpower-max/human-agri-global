import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export const Footer = () => {
  const { t } = useTranslation('common')
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#07101d] text-white pt-[72px] pb-[32px] border-t border-slate-800" id="contact">
      <div className="grid grid-cols-1 md:grid-cols-12 px-6 md:px-[48px] max-w-[1280px] mx-auto gap-[32px]">
        {/* Brand & Info */}
        <div className="col-span-1 md:col-span-4 mb-8 md:mb-0">
          <Link className="mb-5 block hover:opacity-95 transition-opacity" to="/">
            <img src="/logo-official.png" alt="Human Agri Global Logo" className="h-40 md:h-48 w-auto object-contain bg-white p-3.5 rounded-2xl border border-white/10 shadow-xl" />
          </Link>
          <p className="text-[15px] text-slate-400 mb-8 max-w-xs leading-relaxed font-medium">
            {t('slogan')}
          </p>
          <div className="flex gap-3">
            <Link
              className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center hover:bg-[#2E7D32] hover:text-white transition-all shadow-sm"
              to="/"
              aria-label="Website"
            >
              <span className="material-symbols-outlined text-[20px]">language</span>
            </Link>
            <a
              className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center hover:bg-[#2E7D32] hover:text-white transition-all shadow-sm"
              href="mailto:thanhnguyen@humanagriglobal.com"
              aria-label="Email"
            >
              <span className="material-symbols-outlined text-[20px]">mail</span>
            </a>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="col-span-1 md:col-span-2">
          <h4 className="text-[13px] font-black text-slate-200 uppercase tracking-widest mb-6">
            {t('company')}
          </h4>
          <ul className="flex flex-col gap-3.5">
            <li>
              <Link className="text-[14px] font-medium text-slate-400 hover:text-[#2E7D32] transition-colors" to="/about">
                {t('about')}
              </Link>
            </li>
            <li>
              <a className="text-[14px] font-medium text-slate-400 hover:text-[#2E7D32] transition-colors" href="/#certifications">
                Chứng nhận & Tuân thủ
              </a>
            </li>
            <li>
              <Link className="text-[14px] font-medium text-slate-400 hover:text-[#2E7D32] transition-colors" to="/markets">
                {t('markets')}
              </Link>
            </li>
            <li>
              <Link className="text-[14px] font-medium text-slate-400 hover:text-[#2E7D32] transition-colors" to="/news">
                {t('news')}
              </Link>
            </li>
          </ul>
        </div>

        {/* Product Links */}
        <div className="col-span-1 md:col-span-2">
          <h4 className="text-[13px] font-black text-slate-200 uppercase tracking-widest mb-6">
            {t('links')}
          </h4>
          <ul className="flex flex-col gap-3.5">
            <li>
              <Link className="text-[14px] font-medium text-slate-400 hover:text-[#2E7D32] transition-colors" to="/products">
                {t('products')}
              </Link>
            </li>
            <li>
              <Link className="text-[14px] font-medium text-slate-400 hover:text-[#2E7D32] transition-colors" to="/contact">
                {t('contact')}
              </Link>
            </li>
            <li>
              <Link className="text-[14px] font-medium text-slate-400 hover:text-[#2E7D32] transition-colors" to="/chinh-sach-bao-mat">
                {t('privacyPolicy')}
              </Link>
            </li>
            <li>
              <Link className="text-[14px] font-medium text-slate-400 hover:text-[#2E7D32] transition-colors" to="/dieu-khoan">
                {t('termsOfUse')}
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="col-span-1 md:col-span-4">
          <h4 className="text-[13px] font-black text-slate-200 uppercase tracking-widest mb-6">
            {t('office')}
          </h4>
          <address className="not-italic text-[14px] text-slate-400 flex flex-col gap-2 font-medium">
            <span>{t('address')}</span>
            <a className="hover:text-[#2E7D32] mt-2 transition-colors" href="mailto:thanhnguyen@humanagriglobal.com">
              thanhnguyen@humanagriglobal.com
            </a>
            <a className="hover:text-[#2E7D32] transition-colors" href="tel:0362533133">
              0362 533 133
            </a>
          </address>
        </div>

        {/* Copyright */}
        <div className="col-span-1 md:col-span-12 border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-[13px] text-slate-500 font-medium">
            © {currentYear} {t('brand')}. {t('copyright')}
          </span>
          <span className="text-[13px] text-slate-500 flex items-center gap-2 font-medium">
            <span className="material-symbols-outlined text-[16px] text-[#2E7D32]">public</span> {t('globalStandard')}
          </span>
        </div>
      </div>
    </footer>
  )
}
