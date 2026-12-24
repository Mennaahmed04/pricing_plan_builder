
import type { BillingPeriod } from '../types/pricing'

type BillingToggleProps = {
  billingPeriod: BillingPeriod
  onBillingPeriodChange: (period: BillingPeriod) => void
  yearlyDiscountLabel: string | null
}

export default function BillingToggle({
  billingPeriod,
  onBillingPeriodChange,
  yearlyDiscountLabel,
}: BillingToggleProps) {
  return (
    <div
      role='group'
      aria-label='Billing period'
      className='bg-white border border-[#E2E8F0] rounded-lg py-1 flex items-center justify-center gap-2 mb-8 max-w-80'
    >
      <button
        type='button'
        aria-pressed={billingPeriod === 'monthly'}
        onClick={() => onBillingPeriodChange('monthly')}
        className={`font-semibold text-sm py-2 px-5 rounded-md ${billingPeriod === 'monthly'
            ? 'bg-[#2563EB] text-white'
            : 'text-[#64748B] hover:bg-[#2563EB] hover:text-white'
          }`}
      >
        Monthly
      </button>
      <button
        type='button'
        aria-pressed={billingPeriod === 'yearly'}
        onClick={() => onBillingPeriodChange('yearly')}
        className={`py-2 px-5 rounded-md font-semibold ${billingPeriod === 'yearly'
            ? 'bg-[#2563EB] text-white'
            : 'text-[#64748B] hover:bg-[#2563EB] hover:text-white'
          }`}
      >
        Yearly
        {yearlyDiscountLabel && (
          <span
            className={`ml-2 rounded-md px-2 py-1 font-bold ${
              billingPeriod === 'yearly'
                ? 'bg-white text-[#2563EB]'
                : 'bg-[#EFF6FF] text-[#2563EB]'
            }`}
          >
            {yearlyDiscountLabel}
          </span>
        )}
      </button>
    </div>
  )
}
