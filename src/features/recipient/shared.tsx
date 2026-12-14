import type { RoleProps } from '../../domain/batch'
import { Callout } from '../../ui/kit'

export type RecipientProps = RoleProps & { go: (view?: string) => void }

export function Declaration() {
  return (
    <Callout>
      <p><b>Pastries</b> contain wheat, milk, egg · may contain tree nuts, peanuts, soy, sesame. <b>Rolls</b> contain wheat, sesame.</p>
      <small>Final declaration · Chef Ruwan, 9:37 pm. Supplied by the donor; FoodLoop does not test food.</small>
    </Callout>
  )
}
