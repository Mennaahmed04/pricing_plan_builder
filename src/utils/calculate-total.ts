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

export function calculateAnnualSavings(
  plan: Plan | undefined,
  addOns: AddOn[],
): number {
  const planSavings = plan
    ? plan.monthlyPrice * 12 - plan.yearlyPrice
    : 0
  const addOnSavings = addOns.reduce(
    (savings, addOn) =>
      savings + addOn.monthlyPrice * 12 - addOn.yearlyPrice,
    0,
  )

  return Math.max(0, planSavings + addOnSavings)
}