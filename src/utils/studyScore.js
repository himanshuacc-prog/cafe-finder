const AFFORDABILITY_LIMIT = 800
const TOTAL_FACTORS = 5

function amenityFactor(cafe, amenity, label, positiveDescription, negativeDescription) {
  if (cafe.amenities.sampleAvailable.includes(amenity)) {
    return { label, value: true, description: positiveDescription }
  }
  if (cafe.amenities.unavailable.includes(amenity)) {
    return { label, value: false, description: negativeDescription }
  }
  return { label, value: null, description: 'Unknown · excluded from score' }
}

export function getStudyScore(cafe) {
  const affordabilityKnown = Number.isFinite(cafe.priceMax)
  const factors = [
    amenityFactor(cafe, 'Wi-Fi', 'Wi-Fi', 'Available (sample)', 'Unavailable (sample)'),
    amenityFactor(cafe, 'Charging', 'Charging', 'Available (sample)', 'Unavailable (sample)'),
    amenityFactor(
      cafe,
      'Quiet seating',
      'Noise · quiet environment',
      'Quiet (sample)',
      'Not marked quiet (sample)',
    ),
    amenityFactor(
      cafe,
      'Comfortable seating',
      'Comfortable seating',
      'Available (sample)',
      'Unavailable (sample)',
    ),
    {
      label: 'Affordability · max NPR 800',
      value: affordabilityKnown ? cafe.priceMax <= AFFORDABILITY_LIMIT : null,
      description: affordabilityKnown
        ? cafe.priceMax <= AFFORDABILITY_LIMIT
          ? 'Within cap (sample)'
          : 'Above cap (sample)'
        : 'Unknown · excluded from score',
    },
  ]
  const knownFactors = factors.filter((factor) => factor.value !== null)
  const positiveFactors = knownFactors.filter((factor) => factor.value)

  return {
    score: knownFactors.length
      ? Math.round((positiveFactors.length / knownFactors.length) * 100)
      : null,
    knownCount: knownFactors.length,
    totalFactors: TOTAL_FACTORS,
    factors,
  }
}
