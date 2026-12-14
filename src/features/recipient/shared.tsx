import { allergensOf, listed } from '../../domain/allergens'
import type { RoleProps } from '../../domain/batch'
import { Callout } from '../../ui/kit'

export type RecipientProps = RoleProps & { go: (view?: string) => void }

export function Declaration({ batch: b }: Pick<RecipientProps, 'batch'>) {
  const pastries = allergensOf(b, 'pastries')
  const rolls = allergensOf(b, 'rolls')
  const may = (list: readonly string[]) => list.length ? ` · may contain ${listed(list)}` : ''
  return (
    <Callout>
      <p><b>Pastries</b> contain {listed(pastries.contains)}{may(pastries.may)}. <b>Rolls</b> contain {listed(rolls.contains)}{may(rolls.may)}.</p>
      <small>Final declaration · Chef Ruwan, 9:37 pm. Supplied by the donor; FoodLoop does not test food.</small>
    </Callout>
  )
}
