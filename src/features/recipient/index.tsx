import type { RoleProps } from '../../domain/batch'
import { summary } from '../../domain/selectors'
import { Panel } from '../../ui/Panel'
import { RecipientDeclined, RecipientOffer } from './RecipientOffer'

export default function Recipient({ batch: b, send }: RoleProps) {
  if (b.phase === 'offered') return <RecipientOffer batch={b} send={send} />
  if (b.phase === 'declined') return <RecipientDeclined batch={b} />
  const s = summary(b)
  return <Panel title="Temple Community Kitchen">
    {b.paused ? <p>The hotel paused the batch.</p> : b.phase === 'review' ? <>
      <p>How many rolls can you take with the {b.counted.pastries} pastries?</p>
      {([20, 24] as const).map(rolls =>
        <button key={rolls} disabled={!b.verified} onClick={() => send({ type: 'approve', rolls })}>
          Take {rolls} rolls · {rolls + b.counted.pastries} items
        </button>)}
      <button className="secondary" onClick={() => send({ type: 'decline' })}>Decline tonight</button>
    </> : b.phase === 'carrying' && b.approved ? <>
      <p>Count the {s.approved} items together at the door.</p>
      <button onClick={() => send({ type: 'receive', outcome: 'all' })}>Accept all {s.approved}</button>
      <button className="secondary" onClick={() => send({ type: 'receive', outcome: 'missingRoll' })}>
        One roll missing · accept {s.approved - 1}
      </button>
      <button className="secondary" onClick={() => send({ type: 'receive', outcome: 'damagedRolls' })}>
        Bag 2 damaged · set aside {b.approved.rolls} rolls
      </button>
    </> : b.phase === 'received' ? <p>Receipt recorded. Service pending.</p>
      : <p>Reserved {s.approved} items. Confirm receipt only after arrival.</p>}
  </Panel>
}
