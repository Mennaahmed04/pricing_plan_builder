

import { useState } from 'react'
import type { AddOn, BillingPeriod, Plan } from "../types/pricing";
import { calculateAnnualSavings, calculateTotal } from "../utils/calculate-total";
import checkIcon from "../assets/check.svg";

type ConfirmationProps = {
  billingPeriod: BillingPeriod
  plan: Plan
  addOns: AddOn[]
}

export default function Confirmation({
  billingPeriod,
  plan,
  addOns,
}: ConfirmationProps) {
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState<string | null>(null)
  const priceKey = billingPeriod === 'monthly' ? 'monthlyPrice' : 'yearlyPrice'
  const priceSuffix = billingPeriod === 'monthly' ? '/mo' : '/yr'
  const basePrice = plan[priceKey]
  const addOnsTotal = addOns.reduce((subtotal, addOn) => subtotal + addOn[priceKey], 0)
  const annualSavings =
    billingPeriod === 'yearly' ? calculateAnnualSavings(plan, addOns) : 0
  const total = calculateTotal(plan, addOns, billingPeriod)

  async function handleDownloadInvoice() {
    setIsDownloading(true)
    setDownloadError(null)

    try {
      const { downloadInvoice } = await import('../utils/download-invoice')
      downloadInvoice(plan, addOns, billingPeriod)
    } catch (error) {
      console.error('Unable to generate the invoice PDF.', error)
      setDownloadError('The invoice could not be downloaded. Please try again.')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <main className="mx-auto w-full max-w-150">
      <header className="mb-5 flex flex-col items-center text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
          Rafiq SaaS
        </p>
        <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#D1FAE5] border border-[#006C4A]">
          <img src={checkIcon} alt="" aria-hidden="true" className="h-6 w-6" />
        </div>
        <h1 className="mt-3 text-2xl font-semibold text-[#0B1C30]">
          Your Plan Selection
        </h1>
        <p className="mt-2 max-w-md text-sm leading-5 text-[#64748B]">
          Review your selected plan and add-ons. This pricing preview does not activate a subscription or process a payment.
        </p>
        <p className="mt-3 rounded-full border border-[#C3C6D7] bg-[#EFF4FF] px-3 py-1 text-xs text-[#0B1C30]">
          Plan <span className='font-semibold'>{plan.name}</span>
          <span className="mx-2 text-[#0B1C30]">•</span>
          {billingPeriod === 'yearly' ? 'Yearly' : 'Monthly'} billing
          <span className="mx-2 text-[#0B1C30]">•</span>
          Pricing preview
        </p>
      </header>

      <section className="rounded-lg border border-[#CBD5E1] bg-white p-4 sm:p-5">
        <p className="mb-2 text-[11px] font-medium text-[#64748B]">Selected Plan</p>
        <div className="flex items-center justify-between gap-3 rounded-md border border-[#C7D9FF] bg-[#EFF6FF] px-3 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#0F172A]">{plan.name} Plan</p>
            <p className="mt-1 text-sm leading-5 text-[#475569]">{plan.description}</p>
            <p className="text-xs text-[#64748B]">
              {billingPeriod === 'yearly' ? 'Yearly' : 'Monthly'} Billing
            </p>
          </div>
          <p className="whitespace-nowrap text-sm font-bold text-[#0F172A]">
            ${basePrice.toFixed(0)}{priceSuffix}
          </p>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-[11px] font-medium text-[#64748B]">
            Selected Add-ons ({addOns.length})
          </p>
          {addOns.length > 0 ? (
            <div>
              {addOns.map((addOn) => (
                <div
                  key={addOn.id}
                  className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] py-2 text-sm last:border-b-0"
                >
                  <span className="flex min-w-0 items-center gap-2 text-[#334155]">
                    <img src={checkIcon} alt="" aria-hidden="true" className="h-4 w-4 shrink-0" />
                    <span className="truncate">{addOn.name}</span>
                  </span>
                  <span className="whitespace-nowrap text-[#334155]">
                    ${addOn[priceKey].toFixed(0)}{priceSuffix}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-2 text-sm text-[#64748B]">No add-ons selected</p>
          )}
        </div>

        <div className="mt-3 space-y-2 border-t border-[#CBD5E1] pt-3 text-sm">
          <div className="flex justify-between gap-3 text-[#64748B]">
            <span>Base plan</span>
            <span className="whitespace-nowrap text-[#334155]">${basePrice.toFixed(0)}{priceSuffix}</span>
          </div>
          <div className="flex justify-between gap-3 text-[#64748B]">
            <span>Add-ons</span>
            <span className="whitespace-nowrap text-[#334155]">${addOnsTotal.toFixed(0)}{priceSuffix}</span>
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
            <span>Final total</span>
            <span className="whitespace-nowrap text-lg">
              ${total.toFixed(0)}{priceSuffix}
            </span>
          </div>
        </div>
      </section>

      <div className="mt-4 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
        <button
          type="button"
          onClick={handleDownloadInvoice}
          disabled={isDownloading}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1c30] border border-[#C3C6D7] sm:w-auto"
        >
          <span aria-hidden="true">↓</span>
          {isDownloading ? 'Preparing invoice…' : 'Download Invoice'}
        </button>
      </div>
      {downloadError && (
        <p role="alert" className="mt-3 text-right text-sm text-red-600">
          {downloadError}
        </p>
      )}
    </main>
  )
}
