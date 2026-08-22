import { useTranslation } from 'react-i18next'
import { cn } from '@/utils'

interface LanguageSwitcherProps {
  className?: string
}

export const LanguageSwitcher = ({ className }: LanguageSwitcherProps) => {
  const { i18n } = useTranslation()

  const currentLang = i18n.language.startsWith('vi') ? 'vi' : 'en'
  const nextLang = currentLang === 'vi' ? 'en' : 'vi'

  const handleToggle = () => {
    i18n.changeLanguage(nextLang)
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={cn(
        'px-3 py-1 text-xs font-semibold rounded-md border border-slate-300 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer',
        className,
      )}
    >
      {currentLang === 'vi' ? 'EN' : 'VI'}
    </button>
  )
}
