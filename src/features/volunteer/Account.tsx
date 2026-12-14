import { summary } from '../../domain/selectors'
import { Icon, type IconName } from '../../ui/icons'
import {
  Avatar, Card, Facts, Handoff, Hero, IconTile, Note, PageHead, Pill, ProfileHero, Row, Rows, Screen, SectionLabel,
  TextLink, TopBar, Button,
} from '../../ui/kit'
import { viewPath } from '../../ui/nav'
import { Ring, type VolunteerProps } from './shared'
import s from './volunteer.module.css'

const points = viewPath('volunteer', 'points')

export function Reward({ batch: b, tab = 'rewards' }: VolunteerProps & { tab?: '' | 'rewards' }) {
  const mission = summary(b).mission
  return (
    <Screen role="volunteer" tab={tab} footer={<Handoff to="donor" view="record">Donor sees the record</Handoff>}>
      <Hero icon="trophy" chip="Earned when the recipient confirmed · 10:45" title="+1 run credit">
        Same credit whether or not a thank-you was sent.
      </Hero>
      <Card>
        <Row lead={<IconTile icon="trophy" tint="mint" />} title="December mission · Crew UoM" sub={`5 of 8 → ${mission} of 8 runs this month`} end={<Pill>{mission}/8</Pill>} />
        <Row lead={<IconTile icon="star" tint="amber" />} title="Crew level (illustrative)" sub="Silver · 12 of 15 safe handovers to Gold, all time" />
      </Card>
      <Card>
        <h2 className={s.cardTitle}>Crew board</h2>
        <p className={s.small}>Share of held runs completed, Nov 9 – Dec 8 · sample · crews only</p>
        <ol className={s.board}>
          {[['Crew UoM (you)', '23/25 · 92%'], ['Crew Kelaniya', '17/20 · 85%'], ['Crew SJP', '14/18 · 78%']].map(([crew, score], i) => (
            <li key={crew}><span>{i + 1}</span><b>{crew}</b><em>{score}</em></li>
          ))}
        </ol>
      </Card>
      <TextLink strong href={points}>How points and badges work</TextLink>
    </Screen>
  )
}

export function NoRewards({ batch: b }: VolunteerProps) {
  return (
    <Screen role="volunteer" tab="rewards">
      <PageHead title="Rewards" />
      <Hero under tone="amber" icon="trophy" chip="Rewards" title="Nothing new yet">
        Credit arrives only when a recipient confirms a delivery. December mission: {summary(b).mission} of 8 runs.
      </Hero>
      <TextLink strong href={points}>How points and badges work</TextLink>
    </Screen>
  )
}

export function Points() {
  return (
    <Screen role="volunteer" tab="rewards">
      <TopBar role="volunteer" title="Rewards" back={viewPath('volunteer', 'rewards')} plain />
      <p className={s.eyebrow}>Fair by design</p>
      <h1 id="screen-title" tabIndex={-1} className={s.lead}>How points work</h1>
      <Rows>
        {[['+1', 'Safe handover', 'Only when the recipient confirms it'], ['Time', 'Logged time', 'Pickup to receipt, for a club certificate'], ['Crew', 'December mission · 8 runs', 'Everyone in the crew shares it']].map(([tag, title, sub]) => (
          <Row key={tag} lead={<span className={s.tag}>{tag}</span>} title={title} sub={sub} />
        ))}
      </Rows>
      <div className={s.never}>
        <h2>Never earns points</h2>
        <ul>
          <li>Carrying more food or riding faster</li>
          <li>Food that failed the safety check</li>
          <li>Saying no. It never costs you anything.</li>
        </ul>
      </div>
      <Card>
        <h2 className={s.cardTitle}>Badges</h2>
        <div className={s.badges}>
          {([['shield', 'Safe Hands', '5 safe handovers', 1, 'var(--signal)'], ['clock', 'Slot Keeper', 'Keep 3 of 4 adopted slots', .75, 'var(--forest)'], ['star', 'Clear Reporter', 'Report 1 problem honestly', 0, '#cfcbc1']] as [IconName, string, string, number, string][]).map(([icon, title, sub, value, color]) => (
            <div key={title} data-locked={value ? undefined : ''}>
              <Ring value={value} max={1} size={64} color={color} label={`${title}: ${Math.round(value * 100)}%`}><Icon name={icon} size={22} /></Ring>
              <b>{title}</b><span>{sub}</span>
            </div>
          ))}
        </div>
      </Card>
      <p className={s.footnote}>Crew levels (illustrative): Bronze 3 · Silver 8 · Gold 15 · Platinum 25 safe handovers, all time. Crews are ranked, never people. No cash in this version.</p>
    </Screen>
  )
}

export function Crew({ batch: b }: VolunteerProps) {
  const mission = summary(b).mission
  return (
    <Screen role="volunteer" tab="crew">
      <header className={s.crewHead}>
        <Avatar initials="UoM" tint="forest" size={52} />
        <div>
          <h1 id="screen-title" tabIndex={-1}>Crew UoM</h1>
          <p>Rotaract · 12 members · <b>Silver crew</b></p>
        </div>
      </header>
      <section className={s.mission}>
        <Ring value={mission} max={8} size={96} track="rgba(255,255,255,.18)" label={`${mission} of 8 runs done`}><b>{mission}/8</b><small>runs</small></Ring>
        <div><p>December mission</p><h2>{8 - mission} more runs this month</h2></div>
      </section>
      <Card>
        <Row lead={<IconTile icon="calendar" tint="amber" size={42} />} title="Tuesday slot" sub="Available · not adopted" end={<Pill>Opt-in</Pill>} />
      </Card>
      <div className={s.crewStats}>
        {[['18.5 h', 'logged · sample'], ['92%', 'runs kept · 30 days'], ['12/15', 'to Gold level']].map(([value, label]) => (
          <Card key={label}><b>{value}</b>{label}</Card>
        ))}
      </div>
      <Card>
        <h2 className={s.cardTitle}>Ran this month</h2>
        <div className={s.people}><i>SF</i><i>KD</i><i>IP</i><i>RN</i><i>+8</i></div>
        <p className={s.small}>Crews are ranked, never people.</p>
      </Card>
      <Card>
        <Row lead={<IconTile icon="doc" tint="mint" size={42} />} title="Hours certificate" sub="Sample · certificate not built in this demo" />
      </Card>
      <div className={s.openSlot}>
        <Icon name="calendar" size={20} />
        <div><b>Open slot · Thursday</b><span>Kept free for newcomers</span></div>
      </div>
    </Screen>
  )
}

export function Profile() {
  return (
    <Screen role="volunteer" tab="profile">
      <PageHead title="Profile" badge="Sample settings" />
      <ProfileHero initials="SF" name="Sanduni F." sub="Crew UoM · Rotaract, University of Moratuwa" badge="Verified by Crew UoM" />
      <SectionLabel>How I travel</SectionLabel>
      <Facts tint="amber" rows={[
        ['bike', 'Transport', 'Motorbike with an insulated bag'],
        ['nav', 'Distance', 'Up to 5 km from my route home'],
      ]} />
      <SectionLabel>When I’m free</SectionLabel>
      <Facts tint="amber" rows={[
        ['clock', 'Availability', 'Tue and Thu, 9:30–11:00 pm'],
        ['bell', 'Run offers', 'App and SMS · reply within 15 minutes'],
      ]} />
      <SectionLabel>My record</SectionLabel>
      <Facts tint="amber" rows={[
        ['trophy', 'Run credits', '12 safe handovers · crew is Silver'],
        ['star', 'How points work', 'Rules, badges and what never earns points', points],
      ]} />
      <Button kind="secondary" href="#/roles">Switch role</Button>
      <Note icon="spark">Editing settings is not part of this demo.</Note>
    </Screen>
  )
}
