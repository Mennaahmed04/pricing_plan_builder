import type { AddOn, BillingPeriod, Plan } from "../types/pricing";

export function calculateTotal(
  plan: Plan | undefined,
  addOns: AddOn[],
  billingPeriod: BillingPeriod,
): number {
  const priceKey = billingPeriod === 'monthly' ? 'monthlyPrice' : 'yearlyPrice'

  return addOns.reduce(
    (total, addOn) => total + addOn[priceKey],
    plan?.[priceKey] ?? 0,
  )
}