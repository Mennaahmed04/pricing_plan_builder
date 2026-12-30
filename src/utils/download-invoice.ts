import { jsPDF } from 'jspdf'
import type { AddOn, BillingPeriod, Plan } from '../types/pricing'
import { calculateAnnualSavings, calculateTotal } from './calculate-total'

export function downloadInvoice(
  plan: Plan,
  addOns: AddOn[],
  billingPeriod: BillingPeriod,
): void {
  const priceKey =
    billingPeriod === 'monthly' ? 'monthlyPrice' : 'yearlyPrice'

  const priceSuffix =
    billingPeriod === 'monthly' ? '/mo' : '/yr'

  const addOnsTotal = addOns.reduce(
    (total, addOn) => total + addOn[priceKey],
    0,
  )

  const total = calculateTotal(plan, addOns, billingPeriod)
  const annualSavings =
    billingPeriod === 'yearly' ? calculateAnnualSavings(plan, addOns) : 0
  const invoiceDate = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date())

  const document = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageWidth = document.internal.pageSize.getWidth()
  const margin = 48
  const rightEdge = pageWidth - margin

  document.setTextColor(15, 23, 42)
  document.setFont('helvetica', 'bold')
  document.setFontSize(20)
  document.text('RAFIQ SAAS', margin, 58)
  document.setFontSize(16)
  document.text('DRAFT INVOICE', rightEdge, 58, { align: 'right' })

  document.setFont('helvetica', 'normal')
  document.setFontSize(10)
  document.setTextColor(100, 116, 139)
  document.text(`Reference: DRAFT-${Date.now()}`, margin, 82)
  document.text(`Issued: ${invoiceDate}`, margin, 98)
  document.text(`Billing period: ${billingPeriod}`, margin, 114)

  let y = 158
  document.setFont('helvetica', 'bold')
  document.setTextColor(51, 65, 85)
  document.text('Description', margin, y)
  document.text(`Amount ${priceSuffix}`, rightEdge, y, { align: 'right' })
  y += 12
  document.setDrawColor(203, 213, 225)
  document.line(margin, y, rightEdge, y)
  y += 22

  const items = [
    { name: `${plan.name} plan`, amount: plan[priceKey] },
    ...addOns.map((addOn) => ({ name: addOn.name, amount: addOn[priceKey] })),
  ]

  document.setFont('helvetica', 'normal')
  document.setTextColor(51, 65, 85)
  for (const item of items) {
    const lines = document.splitTextToSize(item.name, pageWidth - margin * 2 - 100)
    document.text(lines, margin, y)
    document.text(`$${item.amount.toFixed(2)}`, rightEdge, y, { align: 'right' })
    y += Math.max(22, lines.length * 13 + 8)
    document.setDrawColor(226, 232, 240)
    document.line(margin, y - 6, rightEdge, y - 6)
  }

  y += 12
  document.setFontSize(11)
  document.text('Base plan', margin, y)
  document.text(`$${plan[priceKey].toFixed(2)}`, rightEdge, y, { align: 'right' })
  y += 20
  document.text('Add-ons', margin, y)
  document.text(`$${addOnsTotal.toFixed(2)}`, rightEdge, y, { align: 'right' })
  y += 12
  if (annualSavings > 0) {
    document.setTextColor(4, 120, 87)
    document.text('Annual savings vs monthly billing (already applied)', margin, y)
    document.text(`$${annualSavings.toFixed(2)}`, rightEdge, y, { align: 'right' })
    document.setTextColor(51, 65, 85)
    y += 12
  }
  document.line(margin, y, rightEdge, y)
  y += 26
  document.setFont('helvetica', 'bold')
  document.setFontSize(14)
  document.setTextColor(37, 99, 235)
  document.text('Total', margin, y)
  document.text(`$${total.toFixed(2)} ${priceSuffix}`, rightEdge, y, { align: 'right' })

  y += 34
  document.setFont('helvetica', 'normal')
  document.setFontSize(9)
  document.setTextColor(100, 116, 139)
  document.text(
    'Pricing preview only. No payment has been processed. Taxes and billing details are not included.',
    margin,
    y,
    { maxWidth: pageWidth - margin * 2 },
  )

  document.save(`draft-invoice-${plan.id}-${billingPeriod}.pdf`)
}
