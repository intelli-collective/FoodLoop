export type Forecast = Readonly<{
  sampleMean: number
  assumedAdjustment: number
  uncertainty: number
  low: number
  high: number
}>

export type Candidate = Readonly<{
  id: string
  name: string
  acceptsDietaryNeeds: boolean
  capacity: number
  // Window and arrival are minutes after midnight on the same demo day.
  opensAt: number
  closesAt: number
  arrivalAt: number
  transportAvailable: boolean
  fairTurn: number
  detourMinutes: number
}>

export type PlanningState = Readonly<{
  sampleCounts: readonly number[]
  assumedAdjustment: number
  uncertainty: number
  needsDietaryMatch: boolean
  candidates: readonly Candidate[]
}>

type RejectionReason = 'dietary needs' | 'capacity' | 'arrival before opening' |
  'arrival after closing' | 'transport unavailable'

export type CandidateMatch = Readonly<{
  candidate: Candidate
  eligible: boolean
  reasons: readonly RejectionReason[]
}>

export function forecastSurplus(
  counts: readonly number[], assumedAdjustment = 4, uncertainty = 10,
): Forecast {
  if (counts.length === 0 || counts.some(count => !Number.isFinite(count) || count < 0) ||
      !Number.isFinite(assumedAdjustment) || !Number.isFinite(uncertainty) || uncertainty < 0) {
    throw new RangeError('Forecast inputs must be finite, non-negative counts and uncertainty')
  }
  const sampleMean = counts.reduce((sum, count) => sum + count, 0) / counts.length
  const adjusted = sampleMean + assumedAdjustment
  return { sampleMean, assumedAdjustment, uncertainty,
    low: Math.max(0, Math.floor(adjusted - uncertainty)),
    high: Math.max(0, Math.ceil(adjusted + uncertainty)) }
}

export function matchCandidates(
  candidates: readonly Candidate[], requiredCapacity: number,
  needsDietaryMatch: boolean,
): CandidateMatch[] {
  return candidates.map(candidate => {
    const reasons: RejectionReason[] = []
    if (needsDietaryMatch && !candidate.acceptsDietaryNeeds) reasons.push('dietary needs')
    if (candidate.capacity < requiredCapacity) reasons.push('capacity')
    if (candidate.arrivalAt < candidate.opensAt) reasons.push('arrival before opening')
    if (candidate.arrivalAt > candidate.closesAt) reasons.push('arrival after closing')
    if (!candidate.transportAvailable) reasons.push('transport unavailable')
    return { candidate, eligible: reasons.length === 0, reasons }
  }).sort((a, b) => {
    if (!a.eligible || !b.eligible) return Number(b.eligible) - Number(a.eligible)
    return a.candidate.fairTurn - b.candidate.fairTurn ||
      a.candidate.detourMinutes - b.candidate.detourMinutes
  })
}

export function summarizePlanning(state: PlanningState) {
  const forecast = forecastSurplus(state.sampleCounts, state.assumedAdjustment, state.uncertainty)
  return {
    forecast,
    matches: matchCandidates(state.candidates, forecast.high, state.needsDietaryMatch),
  }
}
