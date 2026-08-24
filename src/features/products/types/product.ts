export type ProductCategory = 'all' | 'freeze-dried' | 'soft-dried' | 'yogurt' | 'cashew-nuts' | 'coffee'

export type CertificationType = 'FSSC 22000 (SGS)' | 'ISO 22000' | 'HACCP' | 'FDA' | 'HALAL' | 'EUDR'

export interface ProductSpec {
  color: string
  flavor: string
  moisture: string
  packaging: string
}

export interface ProductNutrition {
  calories: string
  carbs: string
  vitaminC: string
  fiber: string
}

export interface OEMCapability {
  moq?: string
  processingTypes?: string[]
  packagingOptions?: string[]
  leadTime?: string
  certifications?: CertificationType[]
}

export interface Product {
  id: string
  categoryId: ProductCategory
  tag: string
  title: string
  desc: string
  image: string
  dataAlt?: string
  subtitle?: string
  fullDesc?: string
  ingredients?: string
  technology?: string
  originTitle?: string
  originDesc?: string
  originImage?: string
  overviewImage?: string
  certifications?: CertificationType[]
  specs?: ProductSpec
  nutrition?: ProductNutrition
  oemCapability?: OEMCapability
}

export interface CategoryFilterItem {
  id: ProductCategory
  labelKey: string
  fallbackLabel: string
}


