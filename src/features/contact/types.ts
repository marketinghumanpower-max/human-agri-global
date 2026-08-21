export type InquiryType = 
  | 'export' 
  | 'farm_partner' 
  | 'logistics' 
  | 'quotation' 
  | 'other'

export interface ContactFormInputs {
  fullName: string
  email: string
  phone: string
  company: string
  inquiryType: InquiryType
  subject: string
  message: string
}

export interface ContactShortcut {
  icon: string
  title: string
  value: string
  link: string
}

export interface OfficeDetail {
  title: string
  address: string
  emails: string[]
  phones: string[]
}
