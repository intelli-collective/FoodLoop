import type { FormEvent } from 'react'
import type { RoleProps } from '../domain/batch'
import styles from './App.module.css'

export function ReviseCount({ batch, send }: RoleProps) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    send({ type: 'reviseCount', counted: {
      pastries: Number(data.get('pastries')),
      rolls: Number(data.get('rolls')),
    } })
  }

  return <details className="panel">
    <summary>Correct the count</summary>
    <p>A changed count needs fresh recipe checks, a volunteer hold and kitchen approval.</p>
    <form onSubmit={submit}>
      <fieldset className={styles.declarations} disabled={batch.paused}>
        <legend>Corrected quantities</legend>
        <label>Corrected pastries<input name="pastries" type="number" min="0" step="1" required defaultValue={batch.counted.pastries} /></label>
        <label>Corrected rolls<input name="rolls" type="number" min="1" step="1" required defaultValue={batch.counted.rolls} /></label>
        <button type="submit">Save corrected count</button>
      </fieldset>
    </form>
  </details>
}
