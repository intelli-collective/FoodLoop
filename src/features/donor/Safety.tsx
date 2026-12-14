import { useState } from 'react'
import { allergens, allergensOf, listed, type Allergen } from '../../domain/allergens'
import type { Quantity } from '../../domain/batch'
import { Icon } from '../../ui/icons'
import { Button, Card, FoodArt, Hero, Note, Screen, Segmented, TopBar } from '../../ui/kit'
import { viewPath } from '../../ui/nav'
import type { DonorProps } from './shared'
import s from './donor.module.css'

export const allergenName = (a: Allergen) =>
  a === 'wheat' ? 'Gluten (wheat)' : a === 'milk' ? 'Milk (dairy)' : a === 'egg' ? 'Eggs' : a[0]!.toUpperCase() + a.slice(1)

/** The donor marks what each food contains. Saving updates what the kitchen and volunteer read. */
export function Safety({ batch: b, send, go, item }: DonorProps & { item: keyof Quantity }) {
  const saved = allergensOf(b, item)
  const [contains, setContains] = useState<readonly Allergen[]>(saved.contains)
  const [may, setMay] = useState<readonly Allergen[]>(saved.may)
  const rolls = item === 'rolls'
  const pick = (a: Allergen, to: 'contains' | 'may') => {
    const on = (to === 'contains' ? contains : may).includes(a)
    const without = (list: readonly Allergen[]) => list.filter(x => x !== a)
    const sorted = (list: readonly Allergen[]) => allergens.filter(x => x === a || list.includes(x))
    setContains(to === 'contains' && !on ? sorted(contains) : without(contains))
    setMay(to === 'may' && !on ? sorted(may) : without(may))
  }
  const group = (title: string, help: string, to: 'contains' | 'may', chosen: readonly Allergen[]) => (
    <Card>
      <fieldset className={s.marks} data-tone={to}>
        <legend>{title} <span>({chosen.length})</span></legend>
        <p className={s.small}>{help}</p>
        <div>
          {allergens.map(a => (
            <button type="button" key={a} aria-pressed={chosen.includes(a)} onClick={() => pick(a, to)}>
              {chosen.includes(a) && <Icon name="check" size={13} width={2.4} />}{allergenName(a)}
            </button>
          ))}
        </div>
      </fieldset>
    </Card>
  )
  return (
    <Screen role="donor" footer={
      <Button icon="check" onClick={() => {
        send({ type: 'markAllergens', item, contains, may })
        go(!rolls ? 'safety-rolls' : b.phase === 'count' ? 'declare-pastries' : '')
      }}>{rolls ? 'Save safety check' : 'Save and mark rolls'}</Button>
    }>
      <TopBar role="donor" title="Safety check" back={viewPath('donor')} />
      <Hero tone="amber" icon="shield" chip={`Food ${rolls ? 2 : 1} of 2`} title={`What is in the ${item}?`}
        art={[rolls ? 'roll' : 'croissant']}>
        Mark anything people can be allergic to, such as wheat or dairy.
      </Hero>
      <Segmented items={(['pastries', 'rolls'] as const).map(key => ({
        active: key === item, href: viewPath('donor', `safety-${key}`),
        label: <><FoodArt food={key === 'rolls' ? 'roll' : 'croissant'} size={18} />{key === 'rolls' ? 'Rolls' : 'Pastries'}</>,
      }))} />
      {group('Contains', 'In the recipe', 'contains', contains)}
      {group('May contain', 'Could touch it in the kitchen', 'may', may)}
      <p className={s.markSummary} role="status">
        <b>The kitchen will read:</b> contains {listed(contains)}{may.length ? ` · may contain ${listed(may)}` : ''}.
      </p>
      <Note>Anything left unmarked is declared as not present. Check the recipe and labels first. FoodLoop does not test food.</Note>
    </Screen>
  )
}
