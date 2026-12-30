import type { AddOn, BillingPeriod, Plan } from "../types/pricing";
import { calculateAnnualSavings, calculateTotal } from "../utils/calculate-total";

type OrderSummaryProps = {
  billingPeriod: BillingPeriod
  selectedPlan: Plan | undefined
  selectedAddOns: AddOn[]
  onContinue: () => void
}

export default function OrderSummary({
  billingPeriod,
  selectedPlan,
  selectedAddOns,
  onContinue,
}: OrderSummaryProps) {
  const priceKey = billingPeriod === 'monthly' ? 'monthlyPrice' : 'yearlyPrice'
  const priceSuffix = billingPeriod === 'monthly' ? '/mo' : '/yr'
  const basePrice = selectedPlan?.[priceKey] ?? 0
  const addOnsTotal = selectedAddOns.reduce(
    (subtotal, addOn) => subtotal + addOn[priceKey],
    0,
  )
  const annualSavings =
    billingPeriod === 'yearly'
      ? calculateAnnualSavings(selectedPlan, selectedAddOns)
      : 0
  const total = calculateTotal(selectedPlan, selectedAddOns, billingPeriod)

  return (
    <section className="h-fit w-full min-w-0 rounded-lg border border-[#E2E8F0] bg-white p-4 xl:w-[320px] xl:shrink-0 xl:self-start">
      <h2 className="border-b border-[#E2E8F0] pb-3 font-bold text-[#0F172A]">
        Order Summary
      </h2>

      <div className="grid grid-cols-1 gap-5 py-4 md:grid-cols-2 xl:grid-cols-1">
        <div>
          <p className="mb-2 hidden text-[11px] font-semibold uppercase tracking-wide text-[#64748B] md:block">
            Selected Plan
          </p>
          {selectedPlan ? (
            <div className="flex items-center justify-between gap-3 md:block xl:flex xl:items-center xl:justify-between">
              <div>
                <p className="font-semibold text-[#0F172A]">{selectedPlan.name} Plan</p>
                <p className="text-xs text-[#64748B]">
                  <span className="md:hidden">
                    {billingPeriod === 'yearly' ? 'Yearly' : 'Monthly'} Billing
                  </span>
                  <span className="hidden md:inline">
                    Billing Period: {billingPeriod === 'yearly' ? 'Yearly' : 'Monthly'}
                  </span>
                </p>
              </div>
              <p className="whitespace-nowrap text-sm font-bold text-[#2563EB]">
                ${basePrice.toFixed(0)}{priceSuffix}
              </p>
            </div>
          ) : (
            <p className="text-sm text-[#64748B]">No plan selected</p>
          )}
        </div>

        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
            Selected Add-ons
            <span className="hidden md:inline"> ({selectedAddOns.length})</span>
          </p>
          {selectedAddOns.length > 0 ? (
            <div className="space-y-1">
              {selectedAddOns.map((addOn) => (
                <div key={addOn.id} className="flex items-start justify-between gap-3 text-sm">
                  <span className="text-[#334155]">{addOn.name}</span>
                  <span className="whitespace-nowrap font-semibold text-[#0F172A]">
                    ${addOn[priceKey].toFixed(0)}{priceSuffix}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#64748B]">No add-ons selected</p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-[#E2E8F0] pt-4 md:flex-row md:items-end md:justify-between xl:flex-col xl:items-stretch">
        <div className="space-y-2 text-sm md:flex-1 xl:flex-none">
          <div className="flex justify-between gap-3 text-[#64748B]">
            <span>Base plan</span>
            <span className="whitespace-nowrap font-semibold text-[#334155]">
              ${basePrice.toFixed(0)}{priceSuffix}
            </span>
          </div>
          <div className="flex justify-between gap-3 text-[#64748B]">
            <span>Add-ons</span>
            <span className="whitespace-nowrap font-semibold text-[#334155]">
              ${addOnsTotal.toFixed(0)}{priceSuffix}
            </span>
          </div>
          {annualSavings > 0 && (
            <div className="flex justify-between gap-3 text-emerald-700">
              <span>
                Annual savings
                <span className="block text-xs text-[#64748B]">
                  vs monthly billing; included in yearly prices
                </span>
              </span>
              <span className="whitespace-nowrap font-semibold">
                ${annualSavings.toFixed(0)}/yr
              </span>
            </div>
          )}
          <div className="flex justify-between gap-3 border-t border-[#E2E8F0] pt-3 font-bold text-[#0F172A]">
            <span>Final total:</span>
            <span className="whitespace-nowrap text-lg text-[#2563EB]">
              ${total.toFixed(0)}<span className="ml-1 text-xs font-normal text-[#64748B]">{priceSuffix}</span>
            </span>
          </div>
        </div>
        <button
          type="button"
          disabled={!selectedPlan}
          onClick={onContinue}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 md:flex-1 xl:flex-none"
        >
          Continue with this plan <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}
