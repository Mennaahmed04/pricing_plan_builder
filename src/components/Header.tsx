
import type { BillingPeriod } from '../types/pricing'

type HeaderProps = {
  billingPeriod: BillingPeriod
}

export default function Header({ billingPeriod }: HeaderProps) {
  return (
    <div className="flex flex-col gap-1 mb-8">
      <h6 className='font-semibold text-sm uppercase text-[#2563EB]'>RAFIQ SAAS</h6>
      <h2 className='font-bold text-[32px] text-[#0F172A] '> Choose your plan</h2>
      <p className='text-[#64748B] text-[16px]'>Compare plans, select add-ons, and review your {billingPeriod} subscription.</p>
    </div>
  )
}
