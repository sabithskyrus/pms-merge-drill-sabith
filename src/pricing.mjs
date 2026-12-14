export function quote(rules, nights) {
  const discountPercent = rules.loyaltyDiscountPercent ?? 0
  const nightlyDiscount = Math.round((rules.baseRateCents * discountPercent) / 100)
  const nightlyTaxable = rules.baseRateCents - nightlyDiscount
  const nightlyTax = Math.round((nightlyTaxable * rules.taxPercent) / 100)
  return (nightlyTaxable + nightlyTax) * nights
}
