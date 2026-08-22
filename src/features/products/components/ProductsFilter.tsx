import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import type { ProductCategory, CategoryFilterItem } from '../types/product'

interface ProductsFilterProps {
  categories: CategoryFilterItem[]
  selectedCategory: ProductCategory
  onSelectCategory: (catId: ProductCategory) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export const ProductsFilter: React.FC<ProductsFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) => {
  const { t } = useTranslation()

  return (
    <section className="max-w-[1280px] mx-auto px-6 md:px-[48px] mb-12">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        {/* Category Chips with Framer Motion Layout Springs */}
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id
            return (
              <motion.button
                key={cat.id}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'text-white'
                    : 'text-slate-700 bg-slate-100/80 hover:bg-slate-200/70 border border-slate-200/80'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeFilterPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 bg-[#2E7D32] rounded-full shadow-md shadow-[#2E7D32]/20"
                  />
                )}
                <span className="relative z-10">{t(cat.labelKey, cat.fallbackLabel)}</span>
              </motion.button>
            )
          })}
        </div>

        {/* Search Input with Animated Focus Ring */}
        <div className="relative w-full lg:w-72 group">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t('productsPage.searchPlaceholder', 'Tìm kiếm sản phẩm...')}
            className="w-full bg-transparent border-0 border-b border-slate-300 focus:border-b-2 focus:border-[#2E7D32] focus:ring-0 py-2 pl-0 pr-8 text-[15px] text-slate-900 placeholder:text-slate-400 transition-all outline-none"
          />
          <Search className="w-5 h-5 absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#2E7D32] transition-colors pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
