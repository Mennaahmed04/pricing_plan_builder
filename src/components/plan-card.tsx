import type { BillingPeriod, Plan } from "../types/pricing";
import checkIcon from "../assets/check.svg";

type PlanCardProps = {
  plan: Plan
  billingPeriod: BillingPeriod
  isSelected: boolean
  onSelect: (planId: string) => void
  isTabletWide: boolean
}

export default function PlanCard({
  plan,
  billingPeriod,
  isSelected,
  onSelect,
  isTabletWide,
}: PlanCardProps) {
  const price = billingPeriod === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice
  const priceSuffix = billingPeriod === 'monthly' ? '/mo' : '/yr'
  const billingNote = billingPeriod === 'monthly'
    ? `Billed yearly ($${plan.yearlyPrice}/yr)`
    : `Billed monthly ($${plan.monthlyPrice}/mo)`
  const tabletLayoutClass = isTabletWide
    ? 'md:col-span-2 md:grid md:grid-cols-[minmax(0,1.4fr)_minmax(180px,1fr)] md:grid-rows-[auto_auto] md:items-center md:gap-x-5 lg:col-span-1 lg:flex lg:flex-col'
    : ''

  return (
    <div
      onClick={() => onSelect(plan.id)}
      className={`relative flex h-full w-full min-w-70 cursor-pointer flex-col border-2 rounded-lg p-4 ${tabletLayoutClass} ${
      isSelected ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-[#E2E8F0] bg-white'
    }`}
    >
     {plan.recommended && (
       <span className="absolute -top-3 right-4 rounded bg-[#F59E0B] px-2 py-1 text-xs font-bold uppercase text-white">
         Recommended
       </span>
     )}
     <div className={isTabletWide ? 'md:col-start-1 md:row-start-1 lg:col-auto lg:row-auto' : ''}>
       <h3 className="font-bold text-lg text-[#0F172A]">{plan.name}</h3>
       <p className="text-[#64748B]">{plan.description}</p>
     </div>
     <div className={`py-4 mb-2 gap-1 ${isTabletWide ? 'md:col-start-2 md:row-start-1 lg:col-auto lg:row-auto' : ''}`}>
       <p className="font-bold text-3xl">
         ${price.toFixed(0)} <span className="font-normal text-sm text-[#64748B]">{priceSuffix}</span>
       </p>
       <p className={`text-xs  ${isSelected?'text-[#2563EB]':'text-[#64748B]'}`}>{billingNote}</p>
     </div>
     <div className={`py-5 border-t border-[#E2E8F0] ${isTabletWide ? 'md:col-start-1 md:row-start-2 lg:col-auto lg:row-auto' : ''}`}>
      <h6 className="font-semibold text-[#64748B] text-[12px]">INCLUDED FEATURES:</h6>
      <ul className={`mb-4 ${isTabletWide ? 'md:grid md:grid-cols-2 md:gap-x-4 lg:block' : ''}`}>
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-[#0F172A]">
            <img src={checkIcon} alt="" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
      </div>
      <button
        type="button"
        aria-pressed={isSelected}
        className={`mt-auto flex items-center justify-center gap-2 w-full rounded-md border py-2 font-semibold ${isTabletWide ? 'md:col-start-2 md:row-start-2 lg:col-auto lg:row-auto' : ''} ${
          isSelected
            ? 'border-[#2563EB] bg-[#2563EB] text-white'
            : 'border-[#2563EB] text-[#2563EB] hover:bg-blue-50'
        }`}
      >
        {isSelected && (
          <img
            src={checkIcon}
            alt=""
            aria-hidden="true"
            className="h-4 w-4 brightness-0 invert"
          />
        )}
        {isSelected ? 'Selected Plan' : `Select ${plan.name}`}
      </button>
    </div >
  )
}
