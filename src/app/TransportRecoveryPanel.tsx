import type { Role, RoleProps, TransportRecovery } from '../domain/batch'
import { Panel } from '../ui/Panel'

const status: Record<TransportRecovery, string> = {
  withdrawn: 'Volunteer withdrew. The load stays at the hotel.',
  windowClosed: 'The delivery window closed. The load stays at the hotel.',
  backupPending: 'Backup collection is pending. The load stays at the hotel.',
  backupFailed: 'Backup collection failed. The load stays at the hotel.',
  backupCollected: 'The kitchen collected the load.',
}

export function TransportRecoveryPanel({ batch, role, send }: RoleProps & { role: Role }) {
  const recovery = batch.transportRecovery
  const beforePickup = ['reserved', 'count', 'review', 'ready', 'released'].includes(batch.phase)
  const assigned = batch.assigned || !!batch.assignmentId
  const volunteerControls = role === 'volunteer' && beforePickup && assigned
  const closeWindow = role === 'recipient' && beforePickup && batch.windowFits && !recovery
  const backup = role === 'recipient' && batch.phase === 'ready' &&
    (recovery === 'withdrawn' || recovery === 'windowClosed')
  const offerId = batch.offerId
  if (!volunteerControls && !closeWindow && !recovery && !batch.volunteerOffline) return null

  return <Panel title="Transport · simulation">
    {recovery && <p role="status">{status[recovery]}</p>}
    {batch.volunteerOffline && <p role="status">Volunteer connection is offline.</p>}
    {role === 'volunteer' && batch.volunteerOffline &&
      <button onClick={() => send({ type: 'retryConnection' })}>Retry connection</button>}
    {role === 'volunteer' && recovery === 'withdrawn' && offerId && batch.phase === 'ready' &&
      <button disabled={batch.paused || batch.volunteerOffline}
        onClick={() => send({ type: 'holdRoute', offerId })}>Hold replacement route</button>}
    {backup && <button disabled={batch.paused}
      onClick={() => send({ type: 'requestBackupCollection' })}>Arrange backup collection</button>}
    {role === 'recipient' && recovery === 'backupPending' && <>
      <button disabled={batch.paused}
        onClick={() => send({ type: 'finishBackupCollection', outcome: 'collected' })}>Confirm backup collection</button>
      <button className="secondary" disabled={batch.paused}
        onClick={() => send({ type: 'finishBackupCollection', outcome: 'failed' })}>Report failed collection</button>
    </>}
    {closeWindow || volunteerControls ? <details>
      <summary>Simulate a transport change</summary>
      {closeWindow && <button className="secondary"
        onClick={() => send({ type: 'closeDeliveryWindow' })}>Close delivery window</button>}
      {volunteerControls && <>
        {!batch.volunteerOffline && !batch.paused && <button className="secondary"
          onClick={() => send({ type: 'volunteerOffline' })}>Simulate going offline</button>}
        <button className="secondary" onClick={() => send({ type: 'withdrawRoute' })}>Withdraw from route</button>
      </>}
    </details> : null}
  </Panel>
}
