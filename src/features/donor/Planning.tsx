import { Icon, type IconName } from '../../ui/icons'
import {
  Avatar, Button, ButtonPair, Callout, Card, Facts, FoodArt, Handoff, Hero, IconTile, Note, Pill, Row, Screen,
  TextLink, TopBar,
} from '../../ui/kit'
import { viewPath } from '../../ui/nav'
import { planning, range, type DonorProps } from './shared'
import s from './donor.module.css'

const tuesdays = ['27 Oct', '3 Nov', '10 Nov', '17 Nov', '24 Nov', '1 Dec']
const home = viewPath('donor')

function Sparkline({ counts, high }: { counts: readonly number[]; high: number }) {
  const max = Math.max(...counts, high) / .86
  return (
    <div className={s.spark} role="img" aria-label="Surplus on the past six Tuesdays and tonight’s estimate">
      {counts.map((n, i) => (
        <span key={i}><i style={{ height: `${(n / max) * 64}px` }} />{tuesdays[i]?.split(' ')[0]}</span>
      ))}
      <span data-tonight=""><i />Tdy</span>
    </div>
  )
}

export function Tonight({ batch: b, send, go }: DonorProps) {
  const { forecast, matches } = planning(b)
  const best = matches[0]!.candidate
  const eligible = matches[0]!.eligible
  const counts = (b.planning?.sampleCounts ?? [36, 44, 38, 47, 35, 46])
  const step = b.phase === 'estimate' ? 0 : 1
  const countOpen = b.phase === 'reserved' && !!b.assignmentId
  const countWaits = countOpen ? 'Open now · enter what is left'
    : b.phase === 'reserved' ? 'Opens when Sanduni holds the run'
      : 'Opens when Mrs Kamala reserves and Sanduni holds the run'
  const status = b.phase === 'estimate' ? 'Awaiting'
    : b.phase === 'offered' ? 'Offer sent' : 'Reserved'

  return (
    <Screen role="donor" tab="" footer={
      b.phase === 'estimate' ? (
        <ButtonPair>
          <Button kind="secondary" compact href={viewPath('donor', 'forecast')}>Details</Button>
          <Button icon="check" disabled={!eligible} onClick={() => send({ type: 'listOffer', candidateId: best.id })}>Send estimate</Button>
        </ButtonPair>
      ) : b.phase === 'offered' ? <Handoff to="recipient">Switch to Mrs Kamala</Handoff>
        : !b.assignmentId ? <Handoff to="volunteer">Switch to Sanduni</Handoff>
          : <Button icon="chevronRight" onClick={() => go('count')}>Start the final count</Button>
    }>
      <header className={s.greeting}>
        <Avatar initials="NP" tint="forest" size={42} />
        <div>
          <p>Good evening, Nuwan</p>
          <h1 id="screen-title" tabIndex={-1}>Harbourline Hotel<Icon name="chevronDown" size={16} width={2} /></h1>
        </div>
      </header>

      <section className={s.surplus}>
        <div className={s.surplusTop}>
          <span>Tonight’s surplus</span>
          <span className={s.countBy}><Icon name="clock" size={13} width={2} />Count by 9:45 pm</span>
        </div>
        <div className={s.surplusNumber}>
          <div><b>{range(b)}</b><span>items expected</span></div>
          <Sparkline counts={counts} high={forecast.high} />
        </div>
        <div className={s.mix}>
          <span><FoodArt food="croissant" size={28} /><b>20–30</b> pastries</span>
          <span><FoodArt food="roll" size={28} /><b>15–25</b> rolls</span>
        </div>
        <a className={s.why} href={viewPath('donor', 'forecast')}>
          <Icon name="spark" size={13} />
          <span>Simulated estimate · past Tuesdays + banquet · <u>Why?</u></span>
        </a>
      </section>

      <Card tight>
        <Row lead={<IconTile icon="bag" tint={countOpen ? 'mint' : 'plain'} size={38} />} title="Enter the final count" sub={countWaits}
          href={countOpen ? viewPath('donor', 'count') : undefined} chevron={countOpen} />
      </Card>

      <Card>
        <div className={s.cardHead}>
          <h2>{b.phase === 'estimate' ? 'Suggested for tonight' : 'Tonight’s plan'}</h2>
          <a href={viewPath('donor', 'match')}>Why<Icon name="chevronRight" size={14} width={2} /></a>
        </div>
        <Row lead={<IconTile icon="pot" tint="peach" size={42} />} title={best.name} sub="3.4 km · room for 30 + 25"
          end={<Pill icon="check">{status}</Pill>} />
        {!eligible && <p role="status" className={s.blocked}>No eligible kitchen matches tonight’s constraints.</p>}
        <div className={s.divider} />
        <Row lead={<Avatar initials="SF" size={42} bike />} title="Sanduni · Crew UoM"
          sub={b.assignmentId ? 'Holding tonight’s run' : 'On her route · 12 min detour'}
          end={<span className={s.runs}><Icon name="star" size={13} />24 runs</span>} />
      </Card>

      <Card className={s.plan}>
        <ol>
          {[['Plan', '5:00 pm'], ['Count', '9:45 pm'], ['Release', '9:55 pm'], ['Pickup', '10:15 pm']].map(([label, time], i) => (
            <li key={label} data-state={i < step ? 'done' : i === step ? 'now' : 'todo'}>
              <span>{i < step && <Icon name="check" size={13} width={2.4} />}</span>
              <b>{label}</b><time>{time}</time>
            </li>
          ))}
        </ol>
      </Card>

      <Card tight>
        <Row lead={<IconTile icon="shield" tint="amber" size={38} />} title="Safety check" sub="Recorded at the 9:40 count"
          href={viewPath('donor', 'forecast')} chevron
          end={<span className={s.dashes} aria-label="Not recorded yet"><i /><i /><i /><i /></span>} />
      </Card>
    </Screen>
  )
}

export function Forecast({ batch: b, go }: DonorProps) {
  const { forecast } = planning(b)
  const counts = b.planning?.sampleCounts ?? [36, 44, 38, 47, 35, 46]
  const max = forecast.high
  const open = b.phase === 'estimate'
  return (
    <Screen footer={<>
      <Button icon="check" onClick={() => go()}>{open ? `Use ${range(b)}` : 'Back to tonight'}</Button>
      {open && <TextLink href={viewPath('donor', 'no-surplus')}>No surplus tonight</TextLink>}
    </>} role="donor">
      <TopBar role="donor" title="Tonight’s estimate" back={home} plain />
      <p className={s.eyebrow}>Simulated · simple average · sample data</p>
      <h1 id="screen-title" tabIndex={-1} className={s.lead}>Why we expect {range(b)} items tonight</h1>
      <Card>
        <h2 className={s.chartTitle}>Bakery left over on past Tuesdays</h2>
        <div className={s.chart}>
          {counts.map((n, i) => (
            <span key={i}><b>{n}</b><i style={{ height: `${(n / max) * 6.875}rem` }} />{tuesdays[i]}</span>
          ))}
          <span data-tonight="">
            <b>{range(b)}</b>
            <i style={{ height: '6.875rem', '--solid': `${(forecast.low / max) * 100}%` } as React.CSSProperties} />
            Tonight
          </span>
        </div>
      </Card>
      <Card className={s.sums}>
        {([
          ['clock', 'Past 6 Tuesdays', 'Average left over', `${Math.round(forecast.sampleMean)}`],
          ['crew', 'Banquet tonight · 120 guests', 'Demo assumption: banquets add a little', `+${forecast.assumedAdjustment}`],
          ['spark', 'Range', 'Demo assumption: spread of past Tuesdays', `± ${forecast.uncertainty}`],
        ] as [IconName, string, string, string][]).map(([icon, label, text, value]) => (
          <div key={label}>
            <IconTile icon={icon} size={34} />
            <span><small>{label}</small>{text}</span>
            <b>{value}</b>
          </div>
        ))}
      </Card>
      <Callout tone="mint">
        <b>Your 9:45 pm count always wins.</b> The estimate only gives the recipient and volunteer early notice.
        Nothing is released from an estimate. With no history, staff enter a range by hand.
      </Callout>
    </Screen>
  )
}

export function Match({ batch: b }: DonorProps) {
  const best = planning(b).matches[0]!.candidate
  const checks: [IconName, string, string, string][] = [
    ['nav', 'Distance', '3.4 km', 'Closest open recipient'],
    ['bag', 'Room tonight', '30 + 25 items', `Fits ${range(b)} expected`],
    ['clock', 'Arrival vs window', '~10:45 pm', 'Window 10:15–11:00 · fits'],
    ['leaf', 'Dietary fit', 'Vegetarian · egg OK', 'Matches its needs list'],
    ['crew', 'Fair turn', 'Seaside is next in turn', 'Too small tonight, so Temple'],
  ]
  return (
    <Screen role="donor" footer={
      <ButtonPair>
        {b.phase === 'estimate' && <Button kind="secondary" href={viewPath('donor', 'review')}>Other options</Button>}
        <Button icon="check" href={home}>Keep match</Button>
      </ButtonPair>
    }>
      <TopBar role="donor" title="Why this match" back={home} plain />
      <p className={s.eyebrow}>Simulated · rule-based matching</p>
      <h1 id="screen-title" tabIndex={-1} className={s.lead}>{best.name} is the best fit tonight</h1>
      <Card className={s.checks}>
        {checks.map(([icon, label, value, why]) => (
          <div key={label}>
            <IconTile icon={icon} size={34} />
            <span><small>{label}</small><b>{value}</b></span>
            <em>{why}</em>
            <i><Icon name="check" size={12} width={2.4} /></i>
          </div>
        ))}
      </Card>
      <Card tight>
        <Row lead={<Avatar initials="SF" bike />} title="Sanduni · already on this route"
          sub="12 min detour · location shared only during the run" />
      </Card>
      <div className={s.also}>
        <h2>Also checked</h2>
        <Row title="Seaside Elders’ Home" sub="5.1 km · room for 20" end={<Pill tone="plain">Too small tonight</Pill>} />
        <Row title="Harbour Road Night Shelter" sub="6.8 km · closes 10 pm" end={<Pill tone="plain">Closes too early</Pill>} />
      </div>
      <Note>Simulated rules, not a trained model. Past refusals and game scores are never used. Sample data only.</Note>
    </Screen>
  )
}

export function NoSurplus() {
  return (
    <Screen role="donor" tab="" footer={<Button kind="secondary" href={home}>Back to tonight</Button>}>
      <TopBar role="donor" title="No surplus" back={viewPath('donor', 'forecast')} />
      <Hero tone="ink" icon="home" chip="Closed" title="No surplus tonight. Nothing is sent." />
      <Facts tint="peach" rows={[
        ['pot', 'Offer', 'No offer to any recipient'],
        ['bike', 'Volunteer', 'No run is created'],
        ['check', 'Record', 'Logged as “no surplus”, not as a failure'],
        ['clock', 'Tomorrow', 'A new estimate at 5:00 pm'],
      ]} />
    </Screen>
  )
}

export function Review() {
  return (
    <Screen role="donor" tab="" footer={<>
      <Button icon="check" href={home}>Keep Temple Community Kitchen</Button>
      <Button kind="secondary" href={viewPath('donor', 'review-requested')}>Ask operator to review</Button>
    </>}>
      <TopBar role="donor" title="Match review" back={viewPath('donor', 'match')} />
      <Hero tone="amber" icon="crew" chip="Waiting" title="No other recipient fits tonight" />
      <Facts tint="peach" rows={[
        ['home', 'Seaside Elders’ Home', 'Room for 20 · fewer than tonight’s estimate'],
        ['home', 'Harbour Road Shelter', 'Closes 10:00 pm · arrival 10:45 pm would fail'],
        ['chevronRight', 'Next step', 'Keep the suggestion, or ask the night operator to review'],
        ['spark', 'Simulated', 'Rules only; no model'],
      ]} />
    </Screen>
  )
}

export function ReviewRequested() {
  return (
    <Screen role="donor" tab="" footer={<Button kind="secondary" href={home}>Back to tonight</Button>}>
      <TopBar role="donor" title="Review requested" back={viewPath('donor', 'review')} />
      <Hero tone="ink" icon="clock" chip="Closed" title="Review requested. The offer is not sent yet." />
      <Facts tint="peach" rows={[
        ['user', 'Owner', 'FoodLoop night operator (proposed role)'],
        ['clock', 'Reply by', '5:30 pm · simulated'],
        ['spark', 'Status', 'Estimate held; no volunteer booked'],
      ]} />
    </Screen>
  )
}

