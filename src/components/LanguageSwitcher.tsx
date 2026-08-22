import { useTranslation } from 'react-i18next'
import { cn } from '@/utils'

interface LanguageSwitcherProps {
  className?: string
}

export const LanguageSwitcher = ({ className }: LanguageSwitcherProps) => {
  const { i18n } = useTranslation()

  const currentLang = i18n.language.startsWith('vi') ? 'vi' : 'en'

  const toggleLanguage = () => {
    const nextLang = currentLang === 'vi' ? 'en' : 'vi'
    i18n.changeLanguage(nextLang)
  }

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className={cn(
        'text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-md hover:bg-surface-container-high/60',
        className,
      )}
      title="Switch Language"
    >
      <span className={currentLang === 'vi' ? 'text-primary font-bold' : 'text-on-surface-variant/60'}>
        VI
      </span>
      <span className="text-on-surface-variant/40">/</span>
      <span className={currentLang === 'en' ? 'text-primary font-bold' : 'text-on-surface-variant/60'}>
        EN
      </span>
    </button>
  )
}

