import { summary, total } from '../../domain/selectors'
import { Icon, type IconName } from '../../ui/icons'
import {
  Button, ButtonPair, Card, Facts, FoodArt, FoodRow, Handoff, Hero, IconTile, Note, Pill, Row, Screen, Stepper,
  TextLink, TopBar,
} from '../../ui/kit'
import { viewPath } from '../../ui/nav'
import { Declaration, type RecipientProps } from './shared'
import s from './recipient.module.css'

const home = viewPath('recipient')
const done = viewPath('volunteer', 'rewards')

export function Deliveries({ batch: b }: RecipientProps) {
  return (
    <Screen role="recipient" tab="deliveries" footer={<Button kind="secondary" href={home}>Back to the offer</Button>}>
      <h1 id="screen-title" tabIndex={-1} className={s.tabTitle}>Deliveries</h1>
      <Hero under tone="amber" icon="clock" chip="Deliveries" title="No deliveries yet" art={['bag']} artSize={52}>
        Batch #{b.id} is not released yet. Receipts and thanks appear here after it arrives.
      </Hero>
    </Screen>
  )
}

// These screens show under Offers (the home tab) and under Deliveries, so the caller says which.
type Tab = { tab?: '' | 'deliveries' }

export function Incoming({ batch: b, go, tab = 'deliveries' }: RecipientProps & Tab) {
  const carried = b.phase === 'carrying'
  return (
    <Screen role="recipient" tab={tab} footer={carried
      ? <Handoff onClick={() => go('receive')}>Sanduni arrives</Handoff>
      : <Handoff to="volunteer">Sanduni picks up the bags</Handoff>}>
      <TopBar role="recipient" title="Incoming" back={home + '/profile'} />
      <Hero icon="bike" chip={carried ? 'ETA 10:40 pm' : 'Released'}
        title={carried ? 'Your delivery is on its way' : 'Released. Waiting for pickup.'} art={['bag', 'bag']} artSize={52}>
        {carried ? 'Sanduni picked up 2 bags at 10:12 pm. Arriving about 10:40 pm.' : 'Sanduni scans both bags at the hotel first.'}
      </Hero>
      <Stepper labels={['Released', 'Picked up', 'On the way', 'Received']} done={carried ? 2 : 1} />
      <h2 className={s.section}>Get ready</h2>
      <Facts tint="mint" rows={[
        ['snow', 'Chilled space', `Clear room for ${total(b.approved)} items before 10:40 pm`],
        ['crew', 'Count together', 'Check both bags with Sanduni at the side door'],
      ]} />
    </Screen>
  )
}

export function Receive({ batch: b, send, go }: RecipientProps) {
  const q = b.approved!
  return (
    <Screen role="recipient" tab="deliveries" footer={<>
      <Button icon="check" onClick={() => { send({ type: 'receive', outcome: 'all' }); go() }}>Accept all {total(q)}</Button>
      <ButtonPair>
        <Button kind="secondary" onClick={() => go('mismatch')}>Count is different</Button>
        <Button kind="danger" onClick={() => go('problem')}>Problem or refuse</Button>
      </ButtonPair>
    </>}>
      <TopBar role="recipient" title="Delivery" back={home} />
      <div className={s.arrived}>
        <span>SF</span>
        <div><b>Sanduni is here · 10:45 pm</b><small>2 bags · side door · count together</small></div>
      </div>
      <h1 id="screen-title" tabIndex={-1} className={s.question}>What arrived? <span>A different count is fine.</span></h1>
      <Card>
        {([['Bag 1', q.pastries, 'pastries', 'croissant'], ['Bag 2', q.rolls, 'rolls', 'roll']] as const).map(([bag, n, name, food]) => (
          <Row key={bag} lead={<FoodArt food="bag" size={36} />} title={`${bag} · ${n} ${name}`}
            sub="Sealed · scanned at pickup 10:12 pm" end={<FoodArt food={food} size={24} />} />
        ))}
      </Card>
      <Declaration />
    </Screen>
  )
}

export function Problem({ batch: b, send, go }: RecipientProps) {
  const rolls = b.approved!.rolls
  const options: [IconName, 'peach' | 'amber' | 'plain', string, string, () => void][] = [
    ['bag', 'peach', 'Bag 2 seal is open', `Set the ${rolls} rolls aside · accept bag 1`, () => { send({ type: 'receive', outcome: 'damagedRolls' }); go() }],
    ['minus', 'amber', 'Count is different', 'Enter what you counted', () => go('mismatch')],
    ['chevronLeft', 'plain', 'Refuse the whole delivery', 'No reason needed', () => { send({ type: 'refuseDelivery' }); go() }],
  ]
  return (
    <Screen role="recipient" tab="deliveries">
      <TopBar role="recipient" title="Problem or refuse" back={home + '/receive'} />
      <Hero tone="peach" icon="shield" chip="Problem or refuse" title="What’s wrong?">Tell us now. No one is blamed.</Hero>
      {options.map(([icon, tint, title, sub, run]) => (
        <button type="button" key={title} className={s.choice} onClick={run}>
          <Row lead={<IconTile icon={icon} tint={tint} size={38} />} title={title} sub={sub} chevron />
        </button>
      ))}
      <Note>Damaged, warm or unlabelled food: don’t serve it. Keep it apart until the donor responds.</Note>
    </Screen>
  )
}

export function Mismatch({ batch: b, send, go }: RecipientProps) {
  const q = b.approved!
  const counted = total(q) - 1
  return (
    <Screen role="recipient" tab="deliveries" footer={<>
      <Button icon="check" onClick={() => { send({ type: 'receive', outcome: 'missingRoll' }); go() }}>
        Record {counted} received · 1 missing
      </Button>
      <TextLink warn onClick={() => { send({ type: 'refuseDelivery' }); go() }}>Refuse the whole delivery</TextLink>
    </>}>
      <TopBar role="recipient" title="Count is different" back={home + '/receive'} />
      <Hero tone="amber" chip="Count check" title="What did you count?" art={['roll']}>Sample: one roll is missing from bag 2.</Hero>
      <Card>
        <FoodRow food="croissant" title="Pastries" sub={`Sent ${q.pastries}`} count={q.pastries} />
        <FoodRow food="roll" title="Rolls" sub={`Sent ${q.rolls} · 1 missing`} count={q.rolls - 1} />
      </Card>
      <Card tight>
        <Row lead={<IconTile icon="bag" tint="amber" />} title={`Accept ${counted} · report 1 missing`}
          sub="The missing roll stays unresolved until the donor checks" end={<Pill tone="amber">{counted} + 1</Pill>} />
      </Card>
      <Note>Your entry is kept if you go back. One receipt only; a second tap cannot add another.</Note>
    </Screen>
  )
}

export function Receipt({ batch: b, tab = 'deliveries' }: RecipientProps & Tab) {
  const sum = summary(b)
  const got = b.receipt!.accepted
  const outcome = b.receipt!.outcome

  if (outcome === 'damagedRolls') {
    return (
      <Screen role="recipient" tab={tab} footer={<Button kind="secondary" href={done}>Done</Button>}>
        <TopBar role="recipient" title="Incident receipt" back={home + '/profile'} />
        <Hero tone="peach" icon="shield" chip="Needs follow-up" title={`Incident #214-1 · ${sum.received} accepted, ${sum.unresolved} disputed`} />
        <Facts tint="mint" rows={[
          ['check', 'Accepted', `Bag 1 · ${got.pastries} pastries · now your responsibility`],
          ['shield', 'Disputed', `Bag 2 · ${sum.unresolved} rolls · seal open · set aside, not served`],
          ['user', 'Owner', 'Nuwan (donor) decides collection or disposal'],
          ['clock', 'Next update', 'By 8:00 am Wed · via FoodLoop relay (simulated)'],
          ['crew', 'Shown to', `Nuwan and Sanduni see “${sum.received} accepted · ${sum.unresolved} disputed”`],
          ['trophy', 'Credit', 'Sanduni’s run still counts once'],
        ]} />
      </Screen>
    )
  }
  if (outcome === 'missingRoll') {
    return (
      <Screen role="recipient" tab={tab} footer={<Button kind="secondary" href={done}>Done</Button>}>
        <TopBar role="recipient" title="Partial receipt" back={home + '/profile'} />
        <Hero tone="amber" icon="bag" chip="Waiting" title={`${sum.received} received · ${sum.unresolved} roll unresolved`} />
        <Facts tint="mint" rows={[
          ['check', 'Accepted', `${got.pastries} pastries, ${got.rolls} rolls · now your responsibility`],
          ['bag', 'Unresolved', '1 roll · Nuwan checks the hotel count by 9:00 am'],
          ['crew', 'Shown to', 'Nuwan and Sanduni · same record'],
          ['trophy', 'Credit', 'Sanduni’s run credit still counts · reporting is never penalised'],
          ['heart', 'Impact', `≈ ${sum.meals} meal equivalents (${sum.received} × 0.9, assumed)`],
        ]} />
      </Screen>
    )
  }
  const collected = b.transportRecovery === 'backupCollected'
  return (
    <Screen role="recipient" tab={tab} footer={<>
      <Button icon="check" href={done}>Done</Button>
      {!collected && !b.thanks && <Button kind="secondary" icon="heart" href={home + '/thanks'}>Send a thank-you (optional)</Button>}
    </>}>
      <TopBar role="recipient" title="Received" back={home + '/profile'} />
      <Hero icon="check" chip={collected ? 'Collected by you' : 'Receipt 10:45 pm'} title={`${sum.received} received · service pending`} art={['croissant', 'roll']}>
        {got.pastries} pastries, {got.rolls} rolls. You are now responsible for them.{collected && ' No volunteer run, so no run credit applies.'}
      </Hero>
      <Card>
        <Row lead={<IconTile icon="snow" />} title="Keep chilled" sub="Good until 8:00 am Wed · tell us when you serve" />
        <Row lead={<IconTile icon="crew" />} title="Guest notice" href={home + '/guests'} chevron
          sub={b.noticeChannel ? 'Ready · open to edit or withdraw' : 'Not sent · open it when you know the service time'} />
      </Card>
      <Declaration />
      <Note icon="heart">{b.thanks ? 'Your thank-you was sent.' : 'Thanks are optional. Done and Send reach the same receipt.'}</Note>
    </Screen>
  )
}

export function Thanks({ send, go }: RecipientProps) {
  return (
    <Screen role="recipient" tab="deliveries">
      <TopBar role="recipient" title="Thank-you" back={home} />
      <Hero icon="heart" chip="Thank-you" title="Send a short note?">Optional. Nothing is pre-selected; nothing about guests is shared.</Hero>
      {([
        ['heart', '“Thank you, received safely.”', 'To Nuwan and Sanduni', () => { send({ type: 'sendThanks', choice: 'receivedSafely' }); go() }],
        ['bike', '“Thank you for the late run.”', 'To Sanduni only', () => { send({ type: 'sendThanks', choice: 'lateRun' }); go() }],
        ['chevronRight', 'Skip', 'No message', () => go()],
      ] as [IconName, string, string, () => void][]).map(([icon, title, sub, run]) => (
        <button type="button" key={title} className={s.choice} onClick={run}>
          <Row lead={<IconTile icon={icon} tint="mint" size={38} />} title={title} sub={sub} chevron />
        </button>
      ))}
    </Screen>
  )
}

export function Refused({ tab = 'deliveries' }: Tab) {
  return (
    <Screen role="recipient" tab={tab} footer={<Button kind="secondary" href={home + '/profile'}>Done</Button>}>
      <TopBar role="recipient" title="Delivery refused" back={home + '/profile'} />
      <Hero tone="ink" icon="shield" chip="Closed" title="Delivery refused · 0 accepted" />
      <Facts tint="mint" rows={[
        ['shield', 'Custody', 'Bags stay sealed with Sanduni at the side door'],
        ['user', 'Owner', 'Night operator contacts Nuwan (simulated)'],
        ['check', 'Record', 'Refused · no reason required'],
        ['trophy', 'Credit', 'No extra credit · no penalty'],
      ]} />
      <p className={s.center}><Icon name="shield" size={13} />The donor and volunteer see the same record.</p>
    </Screen>
  )
}
