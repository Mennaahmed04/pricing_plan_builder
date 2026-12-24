export type BillingPeriod = 'monthly' | 'yearly'

export type Plan = {
  id: string
  name: string
  description: string
  monthlyPrice: number
  yearlyPrice: number
  features: string[]
  recommended: boolean
}
export type AddOn = {
  id: string
  name: string
  description: string
  monthlyPrice: number
  yearlyPrice: number
}