import { useState } from 'react'
import { allergensOf, isVegetarian, listed, loadAllergens } from '../../domain/allergens'
import { canApprove, summary, total } from '../../domain/selectors'
import mapMini from '../../assets/v5/mapMini.svg'
import { Icon, type IconName } from '../../ui/icons'
import {
  Avatar, Button, ButtonPair, Card, Facts, FoodArt, FoodRow, Handoff, Hero, IconTile, Note, NumberField, Pill, Row, Screen,
  Stepper, TopBar,
} from '../../ui/kit'
import { viewPath } from '../../ui/nav'
import { Declaration, type RecipientProps } from './shared'
import s from './recipient.module.css'

const home = viewPath('recipient')

export function Offer({ batch: b, go }: RecipientProps) {
  const marks = loadAllergens(b)
  return (
    <Screen role="recipient" tab="" footer={
      <ButtonPair>
        <Button kind="secondary" compact onClick={() => go('decline')}>Not tonight</Button>
        <Button icon="check" disabled={!b.offerId} onClick={() => go('plan')}>Reserve up to 55</Button>
      </ButtonPair>
    }>
      <header className={s.greeting}>
        <IconTile icon="pot" tint="peach" size={42} />
        <div><p>Temple Community Kitchen</p><b>Hello, Mrs Kamala</b></div>
      </header>
      <article className={s.offer}>
        <div className={s.offerTop}><span><i />New offer · #{b.id}</span><b>Reserve by 5:30 pm</b></div>
        <div className={s.offerBody}>
          <div>
            <h1 id="screen-title" tabIndex={-1}>Fresh bakery food for tonight</h1>
            <p className={s.from}>From Harbourline Hotel · arrives ~10:45 pm</p>
          </div>
          {([['croissant', 'Pastries', `Contains ${listed(allergensOf(b, 'pastries').contains)}`, '≤ 30'], ['roll', 'Rolls', `Contains ${listed(allergensOf(b, 'rolls').contains)}`, '≤ 25']] as const).map(([food, name, contains, limit]) => (
            <div key={name} className={s.offerItem}>
              <span className={s.foodTile}><FoodArt food={food} size={36} /></span>
              <span><b>{name}</b><small>{contains}</small></span>
              <em>{limit}</em>
            </div>
          ))}
          <div className={s.tags}>
            <Pill tone="forest" icon="heart">Free · donated</Pill>
            <Pill icon="clock">Good until 8 am</Pill>
            {isVegetarian(b) ? <Pill icon="leaf">Vegetarian</Pill> : <Pill tone="amber" icon="shield">Not vegetarian</Pill>}
          </div>
          <div className={s.allergens}>
            <Icon name="shield" size={16} />
            <div>
              <p><b>Contains</b> {listed(marks.contains)}{!!marks.may.length && <> · <b>May contain</b> {listed(marks.may)}</>}</p>
              <small>Provisional until the 9:40 pm declaration. Not tested by FoodLoop.</small>
            </div>
          </div>
        </div>
      </article>
      <Card tight>
        <Row lead={<Avatar initials="SF" bike />} title="Suggested volunteer: Sanduni" sub="Not confirmed yet · Crew UoM"
          end={<img className={s.miniMap} src={mapMini} alt="Mini map of the route" width="76" height="48" />} />
      </Card>
      <Note>Reply by 5:30 pm. Photos and final count at 9:45 pm. Saying no needs no reason.</Note>
    </Screen>
  )
}

export function Plan({ batch: b, send, go }: RecipientProps) {
  const choices = [
    ['We collect tonight, before 11:30 pm', 'Needs our own transport'],
    ['Hotel keeps it chilled · we collect by 7:30 am', 'Our helper comes at 7:00 am · sample choice'],
    ['We cannot collect', 'Food stays at the hotel and is not donated'],
  ]
  return (
    <Screen role="recipient" tab="" footer={
      <Button icon="check" onClick={() => {
        if (b.offerId) send({ type: 'reserve', offerId: b.offerId })
        go()
      }}>Confirm plan · reserve up to 55</Button>
    }>
      <TopBar role="recipient" title="Delivery plan" back={home} />
      <Hero icon="clock" chip="Delivery plan" title="When can you receive it?" art={['croissant', 'roll']}>
        Reserving up to 30 pastries and 25 rolls
      </Hero>
      <Card>
        <h2 className={s.cardTitle}>Your receiving window</h2>
        <div className={s.window}>
          <div><small>From</small><b>10:15 pm</b></div>
          <span>–</span>
          <div><small>To</small><b>11:00 pm</b></div>
        </div>
        <p className={s.small}>Separate from the food’s limit (good until 8:00 am). That never moves.</p>
      </Card>
      <fieldset className={s.choices}>
        <legend>If no volunteer can come <span>· sample plan</span></legend>
        {choices.map(([title, sub], i) => (
          <label key={title}>
            <input type="radio" name="backup" checked={i === 1} disabled={i !== 1} readOnly />
            <i>{i === 1 && <Icon name="check" size={12} width={2.4} />}</i>
            <span><b>{title}</b><small>{sub}</small></span>
          </label>
        ))}
      </fieldset>
      <Note icon="spark">This demo follows the selected choice. Photos and the final count arrive at 9:45 pm; you can still take less then.</Note>
    </Screen>
  )
}

function Choice({ icon, tint, title, sub, onClick, disabled }: {
  icon: IconName; tint: 'mint' | 'amber' | 'peach' | 'plain'; title: string; sub: string; onClick: () => void; disabled?: boolean
}) {
  return (
    <button type="button" className={s.choice} onClick={onClick} disabled={disabled}>
      <Row lead={<IconTile icon={icon} tint={tint} size={38} />} title={title} sub={sub} chevron />
    </button>
  )
}

export function Review({ batch: b, send, go }: RecipientProps) {
  const all = total(b.counted)
  const less = Math.max(1, b.counted.rolls - 4)
  return (
    <Screen role="recipient" tab="">
      <TopBar role="recipient" title="Final count" back="#/roles" />
      <Hero tone="ink" chip="Final count" title={`${all} items ready`} art={['roll', 'croissant']} artSize={36}>
        2 food photos from Harbourline · 9:40 pm
      </Hero>
      <Card>
        <FoodRow food="croissant" title="Pastries" sub="You reserved up to 30" count={b.counted.pastries} />
        <FoodRow food="roll" title="Rolls" sub="You reserved up to 25" count={b.counted.rolls} />
      </Card>
      <Declaration batch={b} />
      {b.paused && <Note>The hotel paused the batch. Choices reopen when it resumes.</Note>}
      {!b.verified && <Note>Waiting for hotel count verification.</Note>}
      <h2 className={s.question}>How much can you take now?</h2>
      <Choice icon="bag" tint="mint" title={`Take all ${all}`} sub={`${b.counted.pastries} pastries + ${b.counted.rolls} rolls`}
        disabled={!canApprove(b, b.counted.rolls)} onClick={() => send({ type: 'approve', rolls: b.counted.rolls })} />
      {less < b.counted.rolls && (
        <Choice icon="minus" tint="amber" title={`Take ${less} rolls (${b.counted.pastries + less} total)`}
          sub={`Keep pastries at ${b.counted.pastries} · ${b.counted.rolls - less} rolls stay at the hotel, or choose your own number`}
          disabled={!canApprove(b, less)} onClick={() => go('take50')} />
      )}
      <Choice icon="clock" tint="peach" title="We close early tonight" sub="Rechecks the arrival time"
        disabled={!b.windowFits} onClick={() => send({ type: 'closeDeliveryWindow' })} />
      <Choice icon="chevronLeft" tint="plain" title="Withdraw" sub="No reason needed" disabled={b.paused} onClick={() => go('decline')} />
    </Screen>
  )
}

export function Take50({ batch: b, send, go }: RecipientProps) {
  const [less, setLess] = useState(Math.max(1, b.counted.rolls - 4))
  const all = b.counted.pastries + less
  return (
    <Screen role="recipient" tab="" footer={
      <Button icon="check" disabled={!canApprove(b, less)} onClick={() => { send({ type: 'approve', rolls: less }); go() }}>
        Accept {all} items
      </Button>
    }>
      <TopBar role="recipient" title="Confirm change" back={home} />
      <Hero tone="amber" chip="Your change" title={`Accept ${all} items?`} art={['croissant', 'roll']}>
        Rolls {b.counted.rolls} → {less}. Time stays 10:15–11:00 pm.
      </Hero>
      <Card>
        <FoodRow food="croissant" title="Pastries" sub="Unchanged" count={b.counted.pastries} />
        <FoodRow food="roll" title="Rolls" sub={`${b.counted.rolls} counted · ${b.counted.rolls - less} stay with the donor`}
          count={<NumberField label="rolls" max={b.counted.rolls} value={less} onChange={setLess} />} />
      </Card>
      <Card>
        <p className={s.cardTitle}>Reason <span className={s.small}>optional · left blank</span></p>
        <div className={s.tags}>
          <Pill tone="plain">Shelf full</Pill><Pill tone="plain">Fridge full</Pill><Pill tone="plain">Other</Pill>
        </div>
      </Card>
      {b.paused && <Note>The hotel paused the batch. Choices reopen when it resumes.</Note>}
      <Note icon="spark">Sanduni keeps waiting. Nothing leaves until Nuwan releases this new amount.</Note>
    </Screen>
  )
}

export function Waiting({ batch: b }: RecipientProps) {
  if (b.paused) {
    return (
      <Screen role="recipient" tab="">
        <TopBar role="recipient" title="Paused" back="#/roles" />
        <Hero tone="amber" icon="clock" chip="Paused" title="The hotel paused the batch.">
          Waiting for the donor. Nothing leaves until they resume and release.
        </Hero>
      </Screen>
    )
  }
  if (b.phase === 'ready') {
    const sum = summary(b)
    return (
      <Screen role="recipient" tab="" footer={<Handoff to="donor">Nuwan reviews and releases</Handoff>}>
        <TopBar role="recipient" title={`Accepted ${sum.approved}`} back="#/roles" />
        <Hero tone="amber" icon="clock" chip="Waiting" title={`${sum.approved} accepted. Waiting for the donor to release.`} />
        <Facts tint="mint" rows={[
          ['bag', 'Load', `${b.approved!.pastries} pastries + ${b.approved!.rolls} rolls · fits your 5:12 pm reservation`],
          ['chevronRight', 'Next', `Nuwan reviews and releases ${sum.approved}`],
          ['shield', 'If it changes', 'Release freezes until the new amount is reviewed'],
        ]} />
      </Screen>
    )
  }
  const offered = b.phase !== 'estimate'
  return (
    <Screen role="recipient" tab="" footer={!offered
      ? <Handoff to="donor">Donor sends tonight’s estimate</Handoff>
      : !b.assignmentId ? <Handoff to="volunteer">Volunteer holds the run</Handoff>
        : <Handoff to="donor">Donor counts the food</Handoff>}>
      <header className={s.greeting}>
        <IconTile icon="pot" tint="peach" size={42} />
        <div><p>Temple Community Kitchen</p><b>Hello, Mrs Kamala</b></div>
      </header>
      {offered ? (
        <>
          <Hero tone="amber" icon="clock" chip="Reserved" title="Reserved up to 55. Waiting for the final count.">
            Photos and the final count arrive at 9:45 pm. You can still take less then.
          </Hero>
          <Stepper labels={['Reserved', 'Count', 'Release', 'Received']} done={1} />
        </>
      ) : (
        <Hero tone="amber" icon="pot" chip="Offers" title="No offer yet">
          Harbourline sends tonight’s estimate at about 5:00 pm.
        </Hero>
      )}
    </Screen>
  )
}

/** Declining closes the night for all three people, so it takes a second, deliberate tap. */
export function ConfirmDecline({ send, go }: RecipientProps) {
  return (
    <Screen role="recipient" tab="" footer={<>
      <Button kind="danger" onClick={() => { send({ type: 'decline' }); go() }}>Yes, not tonight</Button>
      <Button kind="secondary" onClick={() => go()}>Keep the offer</Button>
    </>}>
      <TopBar role="recipient" title="Not tonight?" back={home} />
      <Hero tone="ink" icon="pot" chip="Please confirm" title="Close tonight’s offer?">
        No reason needed, and it never reduces future offers.
      </Hero>
      <Facts tint="mint" rows={[
        ['pot', 'Donor', 'Nuwan is told; the food stays at the hotel'],
        ['bike', 'Volunteer', 'No run goes ahead'],
        ['clock', 'After this', 'Tonight’s offer cannot be reopened'],
      ]} />
    </Screen>
  )
}

export function Declined({ closedEarly }: { closedEarly?: boolean }) {
  return (
    <Screen role="recipient" tab="" >
      <TopBar role="recipient" title="Offer closed" back="#/roles" />
      <Hero tone="ink" icon="check" chip="Closed"
        title={closedEarly ? 'You close early. Nothing is delivered tonight.' : 'You said not tonight. The offer is closed.'} />
      <Facts tint="mint" rows={[
        ['chat', 'Reason', 'None needed'],
        ['pot', 'Donor', 'Nuwan is told; the food stays at the hotel'],
        ['bike', 'Volunteer', 'No run is booked or the hold is released'],
        ['heart', 'Future', 'Saying no never reduces future offers'],
      ]} />
    </Screen>
  )
}

export function Backup({ batch: b, send }: RecipientProps) {
  const state = b.transportRecovery
  if (state === 'backupFailed') {
    return (
      <Screen role="recipient" tab="">
        <TopBar role="recipient" title="Not donated" back="#/roles" />
        <Hero tone="ink" icon="home" chip="Closed" title="Not donated · retained by the hotel" />
        <Facts tint="mint" rows={[
          ['bag', 'Delivered', '0 items'],
          ['pot', 'Donor', 'Nuwan sees the same status and keeps the food'],
          ['bike', 'Volunteer', 'No run · no credit change'],
          ['heart', 'You', 'No penalty and no reason needed'],
        ]} />
      </Screen>
    )
  }
  if (state === 'backupPending') {
    return (
      <Screen role="recipient" tab="" footer={<>
        <Button icon="check" onClick={() => send({ type: 'finishBackupCollection', outcome: 'collected' })}>We collected and counted it</Button>
        <Button kind="secondary" onClick={() => send({ type: 'finishBackupCollection', outcome: 'failed' })}>Collection failed</Button>
      </>}>
        <TopBar role="recipient" title="Awaiting collection" back="#/roles" />
        <Hero tone="amber" icon="clock" chip="Waiting" title="Awaiting collection by 7:30 am" />
        <Facts tint="mint" rows={[
          ['shield', 'Custody', 'Harbourline Hotel (donor) until handover'],
          ['chevronRight', 'Next step', 'Your helper shows code 214 at the service entrance'],
          ['check', 'Receipt', 'Recorded only when you count it on arrival'],
          ['trophy', 'Credit', 'None · no volunteer run'],
        ]} />
      </Screen>
    )
  }
  const ready = b.phase === 'ready'
  return (
    <Screen role="recipient" tab="" footer={ready ? <>
      <Button icon="check" onClick={() => send({ type: 'requestBackupCollection' })}>Confirm · we’ll collect by 7:30 am</Button>
      <Button kind="secondary" onClick={() => {
        send({ type: 'requestBackupCollection' })
        send({ type: 'finishBackupCollection', outcome: 'failed' })
      }}>We can’t collect after all</Button>
    </> : <Handoff to="volunteer">A volunteer can still hold the run</Handoff>}>
      <TopBar role="recipient" title="Backup plan" back="#/roles" />
      <Hero tone="amber" icon="home" chip="Backup plan" title="No volunteer tonight. Your backup applies.">
        You chose this at 5:12 pm: collect by 7:30 am, Wed 9 Dec.
      </Hero>
      <Stepper labels={['Reserved', 'Ready at hotel', 'Collected', 'Received']} done={1} />
      <Card>
        <Row lead={<IconTile icon="home" tint="plain" />} title="Harbourline Hotel · service entrance" sub="Show batch code 214 · 3.4 km" />
        <Row lead={<IconTile icon="clock" tint="plain" />} title="Collect by 7:30 am" sub="Good until 8:00 am · never extended" />
      </Card>
      <Note>Until you collect, the hotel keeps the food chilled and stays responsible. No volunteer credit applies.</Note>
    </Screen>
  )
}
