import React from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'

interface B2BProductCTAProps {
  onContactClick?: () => void
}

export const B2BProductCTA: React.FC<B2BProductCTAProps> = ({ onContactClick }) => {
  const { t } = useTranslation()

  return (
    <section className="max-w-[1280px] mx-auto px-6 md:px-[48px] pb-24">
      <div className="bg-slate-100/90 rounded-3xl p-8 md:p-14 flex flex-col lg:flex-row items-center justify-between gap-8 border border-slate-200/60 shadow-xs">
        <div className="max-w-2xl text-center lg:text-left">
          <h2 className="font-serif text-[28px] md:text-[34px] font-bold text-[#1B3D1E] mb-3 leading-tight">
            {t('productsPage.cta.title', 'Bạn đang tìm sản phẩm phù hợp?')}
          </h2>
          <p className="text-[16px] text-slate-600 leading-relaxed font-normal">
            {t(
              'productsPage.cta.desc',
              'Trao đổi cùng Human Agri Global về nhu cầu sản phẩm, nguồn cung và cơ hội hợp tác.'
            )}
          </p>
        </div>

        <a
          href="#contact"
          onClick={onContactClick}
          className="inline-flex items-center justify-center bg-[#1B3D1E] hover:bg-[#2E7D32] text-white text-[15px] font-semibold px-8 py-4 rounded-full transition-colors whitespace-nowrap shadow-md group cursor-pointer"
        >
          <span>{t('productsPage.cta.button', 'Liên hệ với chúng tôi')}</span>
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  )
}
