import { listed, loadAllergens } from '../../domain/allergens'
import { summary, total } from '../../domain/selectors'
import mapOffer from '../../assets/v5/mapOffer.svg'
import { Icon } from '../../ui/icons'
import {
  Avatar, Button, ButtonPair, Card, Facts, Handoff, Hero, IconTile, Note, Pill, Row, Screen, Stepper, TopBar,
} from '../../ui/kit'
import { viewPath } from '../../ui/nav'
import { load, Ring, type VolunteerProps } from './shared'
import s from './volunteer.module.css'

const home = viewPath('volunteer')

export function Stops({ pickup, pickupTime, drop, dropTime }: {
  pickup: string; pickupTime: string; drop: string; dropTime: string
}) {
  return (
    <ol className={s.stops}>
      <li><i /><span><b>Harbourline Hotel</b><small>{pickup}</small></span><time>{pickupTime}</time></li>
      <li><i /><span><b>Temple Community Kitchen</b><small>{drop}</small></span><time>{dropTime}</time></li>
    </ol>
  )
}

export function NewRun({ batch: b, send, go }: VolunteerProps) {
  const released = b.transportRecovery === 'withdrawn'
  const mission = summary(b).mission
  return (
    <Screen role="volunteer" tab="" className={s.mapScreen} footer={
      <ButtonPair>
        <Button kind="secondary" onClick={() => go('passed')}>Not this time</Button>
        <Button icon="check" onClick={() => b.offerId && send({ type: 'holdRoute', offerId: b.offerId })}>Hold this run</Button>
      </ButtonPair>
    }>
      <div className={s.map}>
        <img src={mapOffer} alt="Map: tonight’s run from Harbourline Hotel to Temple Community Kitchen" />
        <div className={s.mapTop}>
          <div className={s.hello}><Avatar initials="SF" size={34} /><div><small>Crew UoM</small><b>Hi, Sanduni</b></div></div>
          <span className={s.slot}><Icon name="clock" size={14} />Tue slot</span>
          <a className={s.bell} href={viewPath('volunteer', 'updates')} aria-label="Notifications"><Icon name="bell" size={19} /><i /></a>
        </div>
      </div>
      <div className={s.sheet}>
        <span className={s.grip} />
        <div>
          <div className={s.newRun}>
            <span><i />{released ? 'You released this run' : 'New run · tonight'}</span>
            <span>Reply within <b>15 min</b></span>
          </div>
          <h1 id="screen-title" tabIndex={-1} className={s.time}>10:00 – 10:30 pm</h1>
        </div>
        <Card className={s.runCard}>
          <Stops pickup="Pickup 10:00–10:30 · free by ~11:00" pickupTime="10:00" drop="Receives 10:15–11:00 pm" dropTime="by 11:00" />
          <div className={s.stats}>
            <div><b>2 bags</b>estimate</div>
            <div><b>3.4 km</b>12 min detour</div>
            <div><b>8:00 am</b>good until</div>
          </div>
          <p className={s.contains}><Icon name="shield" size={13} />Contains {listed(loadAllergens(b).contains)}</p>
        </Card>
        <Card>
          <Row lead={<Ring value={mission} max={8} size={44} label={`${mission} of 8 runs done`}><b>{mission}/8</b></Ring>}
            title="December mission" sub={`${8 - mission} more runs for Crew UoM`}
            end={<span className={s.faces}><i>SF</i><i>KD</i><i>+4</i></span>} />
        </Card>
      </div>
    </Screen>
  )
}

export function Passed({ go }: VolunteerProps) {
  return (
    <Screen role="volunteer" tab="" footer={<>
      <Handoff to="donor" view="volunteer">See what the hotel does next</Handoff>
      <Button kind="secondary" onClick={() => go()}>Show the run again</Button>
    </>}>
      <TopBar role="volunteer" title="Tonight’s run" back={home} />
      <Hero tone="amber" icon="bike" chip="Not this time" title="No problem. Saying no never costs you anything.">
        The run can be offered to someone else.
      </Hero>
    </Screen>
  )
}

export function NoRun({ batch: b }: VolunteerProps) {
  return (
    <Screen role="volunteer" tab="" footer={b.phase === 'offered'
      ? <Handoff to="recipient">The kitchen reserves the food</Handoff>
      : <Handoff to="donor">Donor sends tonight’s estimate</Handoff>}>
      <header className={s.plainHead}>
        <h1 id="screen-title" tabIndex={-1}>Runs</h1>
        <a className={s.bell} href={viewPath('volunteer', 'updates')} aria-label="Notifications"><Icon name="bell" size={19} /></a>
      </header>
      <Hero tone="amber" icon="bike" chip="Runs" title="No run yet">
        A run appears here once a kitchen reserves tonight’s food.
      </Hero>
    </Screen>
  )
}

export function Updates({ batch: b, send, go }: VolunteerProps) {
  const open = !!b.offerId && !b.assignmentId && ['reserved', 'count', 'review'].includes(b.phase) && b.windowFits
  return (
    <Screen role="volunteer" tab="">
      <TopBar role="volunteer" title="Updates" back={home} />
      <h1 id="screen-title" tabIndex={-1} className={s.when}>Now</h1>
      {open ? (
        <Card>
          <Row lead={<IconTile icon="bike" tint="peach" />} title={`New run · Batch #${b.id}`} sub="Pickup 10:00–10:30 pm · 12 min off your route · not held yet" />
          <ButtonPair>
            <Button icon="check" onClick={() => { send({ type: 'holdRoute', offerId: b.offerId! }); go() }}>Hold this run</Button>
            <Button kind="secondary" onClick={() => go('passed')}>Not this time</Button>
          </ButtonPair>
        </Card>
      ) : (
        <Card><Row lead={<IconTile icon="bell" tint="amber" />} title={b.assignmentId ? `Batch #${b.id} · you hold this run` : 'Nothing new'}
          sub={b.assignmentId ? 'Open Runs for the latest status' : 'New runs appear here'} href={home} chevron /></Card>
      )}
      <h2 className={s.when}>Earlier · sample batches</h2>
      {[['#206 · delivered 35 items', 'Dec 6'], ['#198 · delivered 22 items', 'Dec 1']].map(([title, day]) => (
        <Card key={day} tight>
          <Row lead={<IconTile icon="check" />} title={`Batch ${title}`} sub="Temple Community Kitchen confirmed" end={<span className={s.day}>{day}</span>} />
        </Card>
      ))}
    </Screen>
  )
}

export function Waiting({ batch: b, send }: VolunteerProps) {
  const ready = b.phase === 'ready'
  const q = load(b)
  return (
    <Screen role="volunteer" tab="" footer={<>
      {ready ? <Handoff to="donor">Donor reviews and releases</Handoff>
        : b.phase === 'review' ? <Handoff to="recipient">The kitchen checks the count</Handoff>
          : <Handoff to="donor">Donor counts the food</Handoff>}
      <Button kind="secondary" onClick={() => send({ type: 'withdrawRoute' })}>I can no longer go</Button>
    </>}>
      <TopBar role="volunteer" title="Tonight’s run" back="#/roles" />
      {b.paused ? (
        <Hero tone="amber" icon="clock" chip="Paused" title="Batch paused by Nuwan. Stay put.">
          Don’t leave. You’ll get an update when the hotel resumes.
        </Hero>
      ) : ready ? (
        <Hero tone="amber" icon="clock" chip="Waiting" title="Load changed. Still wait." art={['bag']} artSize={52}>
          Revision {b.revision} at 9:50 pm: the recipient took {q.rolls} rolls{q.rolls !== b.counted.rolls && `, not ${b.counted.rolls}`}. Wait for the hotel to release.
        </Hero>
      ) : (
        <Hero tone="amber" icon="clock" chip="Waiting" title="Held. Don’t leave yet." art={['bag']} artSize={52}>
          You held this run at 5:20 pm. The hotel counts by 9:45 pm; you’ll get an update by 9:50 pm.
        </Hero>
      )}
      <Stepper labels={['Held', 'Count', 'Accepted', 'Release', 'Go']} done={ready ? 3 : b.phase === 'review' ? 2 : 1} />
      <Card tight>
        {ready ? (
          <Row lead={<IconTile icon="bag" />} title={`${total(q)} items in 2 bags`} sub={`${q.pastries} pastries · ${q.rolls} rolls · good until 8:00 am Wed`}
            end={<Pill tone="amber">Rev {b.revision}</Pill>} />
        ) : (
          <Row lead={<IconTile icon="bag" />} title="Load: estimate only" sub="About 2 bags · final amount after the count" />
        )}
      </Card>
    </Screen>
  )
}

export function Offline({ batch: b, send }: VolunteerProps) {
  return (
    <Screen role="volunteer" tab="" footer={<Button kind="secondary" onClick={() => send({ type: 'retryConnection' })}>Try again</Button>}>
      <TopBar role="volunteer" title="Tonight’s run" back="#/roles" />
      <Hero tone="ink" icon="globe" chip="Simulated offline" title="No connection. Don’t leave.">
        Last confirmed 9:52 pm · Rev {b.revision} · {b.phase === 'released' ? 'Released. Check by SMS before you leave.' : 'Held, waiting for release.'} An old message can never mean Go.
      </Hero>
      <Card>
        <Row lead={<IconTile icon="chat" />} title="Check by SMS" sub="A “GO 214” text from FoodLoop also authorises leaving (simulated)" />
        <Row lead={<IconTile icon="phone" />} title="Still unsure?" sub="Call the night operator (simulated relay)" />
      </Card>
      <Note>A newer cancellation always replaces an older message.</Note>
    </Screen>
  )
}

export function Cancelled({ batch: b }: VolunteerProps) {
  // Declined before the count means no run was ever held, so there is nothing to cancel.
  if (b.phase === 'declined' && !total(b.counted)) {
    return (
      <Screen role="volunteer" tab="">
        <TopBar role="volunteer" title="Runs" back="#/roles" />
        <Hero tone="ink" icon="bike" chip="Closed" title="No run tonight">
          The kitchen said not tonight, so no pickup is needed. This never counts against you.
        </Hero>
      </Screen>
    )
  }
  const reason = b.phase === 'declined' ? 'The recipient said not tonight.'
    : b.transportRecovery === 'windowClosed' ? 'The recipient now closes at 10:30 pm. The earliest arrival, 10:40 pm, would miss it. No alternative fits tonight.'
      : 'The recipient’s backup collection applies, so no run is needed.'
  return (
    <Screen role="volunteer" tab="" footer={<Button icon="check" href={viewPath('volunteer', 'rewards')}>OK, got it</Button>}>
      <TopBar role="volunteer" title="Tonight’s run" back="#/roles" />
      <Hero tone="peach" icon="shield" chip="Cancelled 9:50 pm" title="Do not depart.">{reason}</Hero>
      <Card>
        <Row lead={<IconTile icon="home" />} title="Food stays at Harbourline" sub={b.transportRecovery?.startsWith('backup') ? 'Nuwan is told' : 'Nuwan is told · not donated tonight'} />
        <Row lead={<IconTile icon="star" />} title="Your mission is safe" sub="Cancellations never count against you" />
        <Row lead={<IconTile icon="phone" />} title="Already on the way?" sub="Stop and call the night operator (simulated)" />
      </Card>
    </Screen>
  )
}

export function Refused() {
  return (
    <Screen role="volunteer" tab="">
      <TopBar role="volunteer" title="Tonight’s run" back="#/roles" />
      <Hero tone="ink" icon="shield" chip="Refused" title="The kitchen refused the delivery." />
      <Facts tint="amber" rows={[
        ['bag', 'Bags', 'Keep both sealed; you still have custody'],
        ['phone', 'Next step', 'Call the night operator (simulated relay)'],
        ['trophy', 'Credit', 'No extra credit · no penalty'],
      ]} />
    </Screen>
  )
}

export function RunDone({ batch: b }: VolunteerProps) {
  const sum = summary(b)
  return (
    <Screen role="volunteer" tab="" footer={<>
      <Button icon="trophy" href={viewPath('volunteer', 'rewards')}>See your run credit</Button>
      <Handoff to="donor" view="record">Donor sees the record</Handoff>
    </>}>
      <TopBar role="volunteer" title="Tonight’s run" back="#/roles" />
      <Hero icon="check" chip="Complete · 10:45 pm" title="Run complete. Thank you." art={['bag', 'bag']} artSize={52}>
        The kitchen confirmed what arrived. You are no longer responsible for the food.
      </Hero>
      <Facts tint="amber" rows={[
        ['bag', 'Accepted', `${sum.received} of ${sum.approved} items`],
        ...(sum.unresolved ? [['shield', 'Needs follow-up', `${sum.unresolved} unresolved · Nuwan checks it, not you`] as const] : []),
        ['home', 'Delivered to', 'Temple Community Kitchen · side door'],
      ]} />
    </Screen>
  )
}
