
import type { AddOn, BillingPeriod } from "../types/pricing";

type AddOnCardProps = {
  addOn: AddOn
  billingPeriod: BillingPeriod
  isSelected: boolean
  onToggle: (addOnId: string) => void
}

export default function AddOnCard({
  addOn,
  billingPeriod,
  isSelected,
  onToggle,
}: AddOnCardProps) {
  const price = billingPeriod === 'monthly' ? addOn.monthlyPrice : addOn.yearlyPrice
  const priceSuffix = billingPeriod === 'monthly' ? '/mo' : '/yr'

  return (
    <article
      className={`flex min-h-24 items-center justify-between gap-4 rounded-lg border px-4 py-3 transition-colors ${
        isSelected
          ? 'border-[#2563EB] bg-[#EFF6FF]'
          : 'border-[#E2E8F0] bg-white'
      }`}
    >
      <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggle(addOn.id)}
          className="mt-1 h-5 w-5 shrink-0 accent-[#2563EB]"
        />
        <span className="min-w-0">
          <span className="block font-semibold text-[#0F172A]">{addOn.name}</span>
          <span className="mt-1 block text-sm text-[#64748B]">{addOn.description}</span>
        </span>
      </label>
      <p className={`whitespace-nowrap font-bold ${isSelected ? 'text-[#2563EB]' : 'text-[#0F172A]'}`}>
        ${price.toFixed(0)}<span className="font-normal text-sm text-[#64748B]">{priceSuffix}</span>
      </p>
    </article>
  )
}
