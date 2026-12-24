import AddOnCard from "./add-on-card";
import pricing from "../data/pricing.json";
import type { AddOn, BillingPeriod } from "../types/pricing";

const addOns: AddOn[] = pricing.addons;

type AddOnListProps = {
  billingPeriod: BillingPeriod
  selectedAddOnIds: string[]
  onToggleAddOn: (addOnId: string) => void
}

export default function AddOnList({
  billingPeriod,
  selectedAddOnIds,
  onToggleAddOn,
}: AddOnListProps) {
  return (
    <section className="mt-8 w-full">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="font-bold text-lg text-[#0F172A]">Available Add-ons</h2>
        <span className="whitespace-nowrap text-sm text-[#64748B]">
          {selectedAddOnIds.length} of {addOns.length} selected
        </span>
      </div>
      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
        {addOns.map((addOn) => (
          <AddOnCard
            key={addOn.id}
            addOn={addOn}
            billingPeriod={billingPeriod}
            isSelected={selectedAddOnIds.includes(addOn.id)}
            onToggle={onToggleAddOn}
          />
        ))}
      </div>
    </section>
  )
}
