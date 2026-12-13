import { expect, test } from 'vitest'
import { restore, emptySession } from '../src/app/session'
import { ready } from './helpers'

test('restore replays authorized commands', () => {
  const actions = [{ actor: 'recipient', revision: 1, command: { type: 'approve', rolls: 20 } }]
  expect(restore(JSON.stringify(actions)).batch).toEqual(ready)
})
test.each(['{', 'null', '[{}]', '[{"actor":"donor","revision":1,"command":{"type":"release"}}]'])(
  'bad sessions reset on load: %s', raw => expect(restore(raw)).toEqual(emptySession),
)
