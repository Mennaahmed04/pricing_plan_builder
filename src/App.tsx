import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import BillingToggle from './components/billing-toggle'
import Confirmation from './components/confirmation'
import PriceBreakdown from './components/price-breakdown'
import pricing from './data/pricing.json'
import type { AddOn, BillingPeriod, Plan } from './types/pricing'

type PricingSelection = {
  billingPeriod: BillingPeriod
  selectedPlanId: string | null
  selectedAddOnIds: string[]
}

const selectionStorageKey = 'pricing-plan-builder.selection'
const defaultSelection: PricingSelection = {
  billingPeriod: 'monthly',
  selectedPlanId: null,
  selectedAddOnIds: [],
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function loadSelection(): PricingSelection {
  try {
    const saved = localStorage.getItem(selectionStorageKey)
    if (!saved) return defaultSelection

    const parsed: unknown = JSON.parse(saved)
    if (!isRecord(parsed)) {
      console.warn('Saved pricing selection was invalid; using defaults.')
      return defaultSelection
    }

    if (parsed.billingPeriod !== 'monthly' && parsed.billingPeriod !== 'yearly') {
      console.warn('Saved billing period was invalid; using defaults.')
      return defaultSelection
    }

    const selectedPlanId =
      typeof parsed.selectedPlanId === 'string' &&
      pricing.plans.some((plan) => plan.id === parsed.selectedPlanId)
        ? parsed.selectedPlanId
        : null
    const selectedAddOnIds = Array.isArray(parsed.selectedAddOnIds)
      ? parsed.selectedAddOnIds.filter(
          (id): id is string =>
            typeof id === 'string' && pricing.addons.some((addOn) => addOn.id === id),
        )
      : []

    return {
      billingPeriod: parsed.billingPeriod,
      selectedPlanId,
      selectedAddOnIds: [...new Set(selectedAddOnIds)],
    }
  } catch (error) {
    console.error('Unable to restore the saved pricing selection.', error)
    return defaultSelection
  }
}

function App() {
  const navigate = useNavigate()
  const [selection, setSelection] = useState<PricingSelection>(loadSelection)
  const { billingPeriod, selectedPlanId, selectedAddOnIds } = selection

  useEffect(() => {
    try {
      localStorage.setItem(selectionStorageKey, JSON.stringify(selection))
    } catch (error) {
      console.error('Unable to save the pricing selection.', error)
    }
  }, [selection])

  const selectedPlan: Plan | undefined = pricing.plans.find(
    (plan) => plan.id === selectedPlanId,
  )
  const selectedAddOns: AddOn[] = pricing.addons.filter((addOn) =>
    selectedAddOnIds.includes(addOn.id),
  )

  const yearlyDiscounts = pricing.plans
    .filter((plan) => plan.monthlyPrice > 0)
    .map((plan) =>
      Math.round((1 - plan.yearlyPrice / (plan.monthlyPrice * 12)) * 100),
    )
  const highestDiscount = Math.max(0, ...yearlyDiscounts)
  const discountsMatch =
    yearlyDiscounts.length > 0 &&
    yearlyDiscounts.every((discount) => discount === yearlyDiscounts[0])
  const yearlyDiscountLabel =
    highestDiscount > 0
      ? discountsMatch
        ? `Save ${highestDiscount}%`
        : `Save up to ${highestDiscount}%`
      : null

  function toggleAddOn(addOnId: string) {
    setSelection((current) => ({
      ...current,
      selectedAddOnIds: current.selectedAddOnIds.includes(addOnId)
        ? current.selectedAddOnIds.filter((id) => id !== addOnId)
        : [...current.selectedAddOnIds, addOnId],
    }))
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="flex flex-col bg-[#F8FAFC] p-4 sm:p-6 lg:p-12">
            <Header billingPeriod={billingPeriod} />
            <BillingToggle
              billingPeriod={billingPeriod}
              onBillingPeriodChange={(period) =>
                setSelection((current) => ({ ...current, billingPeriod: period }))
              }
              yearlyDiscountLabel={yearlyDiscountLabel}
            />
            <PriceBreakdown
              billingPeriod={billingPeriod}
              selectedPlanId={selectedPlanId}
              onSelectPlan={(planId) =>
                setSelection((current) => ({ ...current, selectedPlanId: planId }))
              }
              selectedAddOnIds={selectedAddOnIds}
              onToggleAddOn={toggleAddOn}
              onContinue={() => navigate('/confirmation')}
            />
          </div>
        }
      />
      <Route
        path="/confirmation"
        element={
          selectedPlan ? (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] p-6 sm:p-12">
              <Confirmation
                billingPeriod={billingPeriod}
                plan={selectedPlan}
                addOns={selectedAddOns}
              />
            </div>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
