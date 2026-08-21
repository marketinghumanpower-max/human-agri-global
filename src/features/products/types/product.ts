export type ProductCategory = 'all' | 'freeze-dried' | 'soft-dried' | 'fruit-nuts'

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
  specs?: ProductSpec
  nutrition?: ProductNutrition
}

export interface CategoryFilterItem {
  id: ProductCategory
  labelKey: string
  fallbackLabel: string
}

