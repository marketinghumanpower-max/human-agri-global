export type MarketRegionId = 'all' | 'asia' | 'europe' | 'north-america' | 'middle-east'

export interface MarketRegionFilter {
  id: MarketRegionId
  name: string
  count?: number
}

export interface MarketItem {
  id: string
  regionId: MarketRegionId
  regionName: string
  title: string
  tagline: string
  description: string
  image: string
  imageAlt: string
  standards: string[]
  exportProducts: string[]
  annualVolume: string
  growthRate: string
  coordinates: {
    lat: number
    lng: number
  }
  keyPartners: string[]
  featured?: boolean
}

export interface MarketCertification {
  name: string
  code: string
  desc: string
  iconName?: string
}

export interface SupplyHub {
  id: string
  name: string
  lat: number
  lng: number
  color: string
  status: string
  volume: string
  products?: string
}
