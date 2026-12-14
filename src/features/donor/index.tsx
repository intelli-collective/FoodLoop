import type { RoleProps } from '../../domain/batch'
import { canRelease, summary } from '../../domain/selectors'
import { Panel } from '../../ui/Panel'
import { DonorCount } from './DonorCount'
import { DonorTonight } from './DonorTonight'

export default function Donor({ batch: b, send }: RoleProps) {
  if (b.phase === 'estimate') return <DonorTonight batch={b} send={send} />
  if (b.phase === 'reserved' || b.phase === 'count') {
    return <DonorCount batch={b} send={send} />
  }
  const s = summary(b)
  return <Panel title="Harbourline Hotel">
    {b.phase === 'review' && <p>Wait for the kitchen to confirm how much it can receive.</p>}
    {b.phase === 'ready' && <>
      <p>{s.approved} approved. Keep {s.retained} rolls at the hotel.</p>
      <button disabled={!canRelease(b)} onClick={() => send({ type: 'release' })}>
        Release {s.approved} items
      </button>
    </>}
    {(b.phase === 'review' || b.phase === 'ready') &&
      <button className="secondary" onClick={() => send({ type: b.paused ? 'resume' : 'pause' })}>
        {b.paused ? 'Resume review' : 'Pause batch'}
      </button>}
    {b.phase === 'released' && <p>Released to Sanduni. Awaiting pickup.</p>}
    {b.phase === 'carrying' && <p>Sanduni has both bags. Awaiting the kitchen’s count.</p>}
    {b.phase === 'received' && <p>Estimated impact · {s.meals} meal equivalents and {s.kilograms} kg.
      Assumed 0.9 meal and 0.08 kg per accepted item.</p>}
    {b.phase === 'declined' && <p>Keep all items at the hotel. No delivery.</p>}
  </Panel>
}
