import AddOnList from "./add-on-list";
import OrderSummary from "./order-summary";
import PlanList from "./plan-list";
import pricing from "../data/pricing.json";
import type { AddOn, BillingPeriod, Plan } from '../types/pricing'

type PriceBreakdownProps = {
  billingPeriod: BillingPeriod
  selectedPlanId: string | null
  onSelectPlan: (planId: string) => void
  selectedAddOnIds: string[]
  onToggleAddOn: (addOnId: string) => void
  onContinue: () => void
}

export default function PriceBreakdown({
  billingPeriod,
  selectedPlanId,
  onSelectPlan,
  selectedAddOnIds,
  onToggleAddOn,
  onContinue,
}: PriceBreakdownProps) {
  const selectedPlan: Plan | undefined = pricing.plans.find(
    (plan) => plan.id === selectedPlanId,
  )
  const selectedAddOns: AddOn[] = pricing.addons.filter((addOn) =>
    selectedAddOnIds.includes(addOn.id),
  )

  return (
    <div data-billing-period={billingPeriod} className="flex flex-col justify-between gap-8 xl:flex-row xl:items-start xl:gap-5">
      <div className="min-w-0 flex-1">
      <PlanList
        billingPeriod={billingPeriod}
        selectedPlanId={selectedPlanId}
        onSelectPlan={onSelectPlan}
      />
      <AddOnList
        billingPeriod={billingPeriod}
        selectedAddOnIds={selectedAddOnIds}
        onToggleAddOn={onToggleAddOn}
      />
      </div>
      <OrderSummary
        billingPeriod={billingPeriod}
        selectedPlan={selectedPlan}
        selectedAddOns={selectedAddOns}
        onContinue={onContinue}
      />
    </div>
  )
}
