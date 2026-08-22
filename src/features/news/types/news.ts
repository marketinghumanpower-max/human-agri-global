export type ArticleCategory =
  | 'ALL'
  | 'COMPANY'
  | 'MARKET'
  | 'AGRICULTURE'
  | 'IMPORT_EXPORT'
  | 'PRODUCTS'

export interface CategoryOption {
  id: ArticleCategory
  labelKey: string
  labelVi: string
  labelEn: string
}

export interface NewsArticle {
  id: string
  slug: string
  title: string
  titleEn?: string
  excerpt: string
  excerptEn?: string
  content: string[]
  category: ArticleCategory
  categoryLabelVi: string
  categoryLabelEn: string
  date: string
  dateEn: string
  readTime: string
  imageUrl: string
  imageAlt: string
  featured?: boolean
  author?: {
    name: string
    role: string
    avatar?: string
  }
  tags?: string[]
}
