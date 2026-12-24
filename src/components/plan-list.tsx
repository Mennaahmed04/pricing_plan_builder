import PlanCard from "./plan-card";
import pricing from "../data/pricing.json";
import type { BillingPeriod, Plan } from "../types/pricing";

const plans: Plan[] = pricing.plans;

type PlanListProps = {
  billingPeriod: BillingPeriod
  selectedPlanId: string | null
  onSelectPlan: (planId: string) => void
}

export default function PlanList({
  billingPeriod,
  selectedPlanId,
  onSelectPlan,
}: PlanListProps) {
  return (
    <div>
      <h2 className="font-bold text-lg text-[#0F172A]">Plans</h2>
      <div className="mt-4 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            billingPeriod={billingPeriod}
            isSelected={selectedPlanId === plan.id}
            onSelect={onSelectPlan}
            isTabletWide={index === 2}
          />
      ))}
      </div>
    </div>
  )
}
