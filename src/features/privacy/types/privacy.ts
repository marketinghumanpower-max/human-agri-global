export type SubSectionType = 'paragraph' | 'list' | 'info' | 'warning' | 'success'

export interface PrivacySubSection {
  type: SubSectionType
  content: string | string[]
  badge?: string
}

export interface PrivacySection {
  id: string
  num: string
  title: string
  shortTitle: string
  iconName: string
  description: string
  subsections: PrivacySubSection[]
}

export interface PrivacyFilterState {
  searchQuery: string
  activeSectionId: string
}
