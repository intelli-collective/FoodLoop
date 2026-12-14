import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import { Panel } from '../../ui/Panel'
import { DonorCount } from './DonorCount'
import { DonorRelease } from './DonorRelease'
import { DonorTonight } from './DonorTonight'

export default function Donor({ batch: b, send }: RoleProps) {
  if (b.phase === 'estimate') return <DonorTonight batch={b} send={send} />
  if (b.phase === 'reserved' || b.phase === 'count') {
    return <DonorCount batch={b} send={send} />
  }
  if (b.phase === 'review' || b.phase === 'ready' || b.phase === 'released' || b.phase === 'carrying') {
    return <DonorRelease batch={b} send={send} />
  }
  const s = summary(b)
  return <Panel title="Harbourline Hotel">
    {b.phase === 'received' && <p>Estimated impact · {s.meals} meal equivalents and {s.kilograms} kg.
      Assumed 0.9 meal and 0.08 kg per accepted item.</p>}
    {b.phase === 'declined' && <p>Keep all items at the hotel. No delivery.</p>}
  </Panel>
}
