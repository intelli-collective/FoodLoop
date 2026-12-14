import type { RoleProps } from '../../domain/batch'
import { Panel } from '../../ui/Panel'
import { DonorCount } from './DonorCount'
import { DonorImpact } from './DonorImpact'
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
  if (b.phase === 'received') return <DonorImpact batch={b} send={send} />
  return <Panel title="Harbourline Hotel">
    {b.phase === 'declined' && <p>Keep all items at the hotel. No delivery.</p>}
  </Panel>
}
