import type { Batch, Command, Role } from '../src/domain/batch'
import { transition } from '../src/domain/transition'
import { initialBatch } from '../src/scenarios/initial'

export function send(batch: Batch, actor: Role, command: Command) {
  return transition(batch, { actor, revision: batch.revision, command })
}

export const ready = send(initialBatch, 'recipient', { type: 'approve', rolls: 20 })
export const released = send(ready, 'donor', { type: 'release' })
export const first = send(released, 'volunteer', { type: 'scan', id: '214-1' })
export const both = send(first, 'volunteer', { type: 'scan', id: '214-2' })
export const carrying = send(both, 'volunteer', { type: 'pickup' })
