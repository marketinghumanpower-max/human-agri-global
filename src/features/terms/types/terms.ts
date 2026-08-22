export interface TermsSubsection {
  title?: string
  content: string | string[]
  type?: 'paragraph' | 'list' | 'warning' | 'info'
}

export interface TermsSection {
  id: string
  num: string
  title: string
  shortTitle: string
  iconName: string
  description: string
  subsections: TermsSubsection[]
  updatedAt?: string
}

export interface TOCItem {
  id: string
  num: string
  title: string
  shortTitle: string
}
