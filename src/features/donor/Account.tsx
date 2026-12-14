import { canPrepareGuestNotice, summary, total } from '../../domain/selectors'
import { Icon } from '../../ui/icons'
import {
  Button, Card, Facts, Hero, IconTile, Note, PageHead, Pill, ProfileHero, Row, Screen, SectionLabel, Segmented, Timeline,
  TopBar, type Step,
} from '../../ui/kit'
import { viewPath } from '../../ui/nav'
import { range, type DonorProps } from './shared'
import s from './donor.module.css'

const earlier = [
  ['Dec 7', 38, 'Harbour Road Night Shelter'], ['Dec 6', 35, 'Temple Community Kitchen'],
  ['Dec 5', 41, 'Seaside Elders’ Home'], ['Dec 4', 24, 'Temple Community Kitchen'],
  ['Dec 3', 27, 'Harbour Road Night Shelter'], ['Dec 2', 30, 'Seaside Elders’ Home'],
  ['Dec 1', 22, 'Temple Community Kitchen'],
] as const

export function History({ batch: b }: DonorProps) {
  const received = summary(b).received
  const counts = [...earlier.map(row => row[1]).reverse(), ...(received === null ? [] : [received])]
  const sum = counts.reduce((a, n) => a + n, 0)
  return (
    <Screen role="donor" tab="history">
      <PageHead title="History" badge="Sample ledger" />
      <section className={s.ledgerHero}>
        <h2>Dec 1–{received === null ? 7 : 8} · items accepted per handover</h2>
        <p>{sum} items · {counts.length} handovers</p>
        <div className={s.ledgerChart}>
          {counts.map((n, i) => (
            <span key={i} data-tonight={i === 7 ? '' : undefined}><b>{n}</b><i style={{ height: `${n * 1.4}px` }} />{i + 1}</span>
          ))}
        </div>
      </section>
      <Card className={s.ledger}>
        {received !== null ? (
          <a href={viewPath('donor', 'record')}>
            <time>Dec 8</time><span><b>{received} items</b><small>Temple Community Kitchen</small></span>
            <Pill>Record</Pill><Icon name="chevronRight" size={16} />
          </a>
        ) : (
          <a href={viewPath('donor')}>
            <time>Dec 8</time><span><b>Tonight · in progress</b><small>Temple Community Kitchen</small></span><em>Not counted yet</em>
          </a>
        )}
        {earlier.map(([day, n, place]) => (
          <div key={day}><time>{day}</time><span><b>{n} items</b><small>{place}</small></span><em>Received</em></div>
        ))}
      </Card>
      <Note icon="spark">Synthetic sample data. Only Dec 8 (Batch #214) has a full record in this demo.</Note>
    </Screen>
  )
}

export function Impact({ batch: b }: DonorProps) {
  const sum = summary(b)
  const segmented = <Segmented items={[{ label: 'This handover', active: true }, { label: sum.received === null ? 'Dec 1–7' : 'Dec 1–8', active: false, href: viewPath('donor', 'history') }]} />
  if (sum.received === null) {
    return (
      <Screen role="donor" tab="impact">
        <PageHead title="Impact" badge="Sample data" />
        {segmented}
        <Hero under tone="amber" icon="heart" chip="Upcoming" title="Nothing to count yet">
          Impact appears only after the recipient confirms what arrived.
        </Hero>
      </Screen>
    )
  }
  return (
    <Screen role="donor" tab="impact" footer={<Button kind="secondary" icon="clock" href={viewPath('donor', 'history')}>View history (Dec 1–8)</Button>}>
      <PageHead title="Impact" badge="Sample data" />
      {segmented}
      <section className={s.impact}>
        <p>Received 10:45 pm · Temple Community Kitchen</p>
        <div className={s.impactBig}><b>{sum.received}</b><span>items accepted</span></div>
        <div className={s.impactStats}>
          <div><b>≈ {sum.meals}</b>meal equivalents</div>
          <div><b>≈ {sum.kilograms} kg</b>not binned</div>
          <div><b>50 min</b>release → receipt</div>
        </div>
      </section>
      <Card>
        {!!sum.retained && <Row lead={<IconTile icon="bag" />} title={`${sum.retained} rolls retained by the donor`} sub="Not delivered, so not counted in impact" />}
        {!!sum.unresolved && <Row lead={<IconTile icon="shield" tint="peach" />} title={`${sum.unresolved} unresolved`} sub="Not counted until the donor checks" />}
        <Row lead={<IconTile icon="heart" />} title="Thank-you"
          sub={b.thanks ? 'The recipient chose to send one' : canPrepareGuestNotice(b) ? 'Optional · none sent' : 'No thank-you'} />
      </Card>
      <Note icon="spark">Estimates use our assumptions: 0.9 meal and 0.08 kg per accepted item. They are not measured outcomes or people fed.</Note>
    </Screen>
  )
}

export function Record({ batch: b, tab = 'history' }: DonorProps & { tab?: '' | 'history' }) {
  const sum = summary(b)
  const done = b.phase === 'received'
  const steps: Step[] = [
    { title: `Estimate ${range(b)} sent`, sub: 'Nuwan', time: '5:00', state: 'done' },
    { title: 'Reserved up to 55 · window 10:15–11:00', sub: 'Mrs Kamala · backup: collect by 7:30 am', time: '5:12', state: 'done' },
    { title: 'Run held', sub: 'Sanduni', time: '5:20', state: 'done' },
    { title: 'Item declarations recorded', sub: 'Chef Ruwan · pastries 9:35, rolls 9:37', time: '9:37', state: 'done' },
    { title: `Counted ${total(b.counted)} · 2 food photos`, sub: 'Nuwan', time: '9:40', state: 'done' },
    { title: sum.retained ? `Rolls ${b.counted.rolls} → ${b.approved?.rolls} · accepted ${sum.approved}` : `Accepted ${sum.approved}`, sub: 'Mrs Kamala · reason left blank', time: '9:50', state: 'done' },
    { title: `Released ${sum.approved}${sum.retained ? ` · ${sum.retained} rolls retained` : ''}`, sub: 'Nuwan', time: '9:55', state: 'done' },
    ...(b.transportRecovery === 'backupCollected'
      ? [{ title: `Collected ${sum.received} by the recipient`, sub: 'No volunteer run', time: '7:30', state: 'done' as const }]
      : [
        { title: 'Bag 1 and bag 2 scanned · pickup confirmed', sub: 'Sanduni takes custody', time: '10:12', state: 'done' as const },
        { title: `Received ${sum.received} · ${sum.unresolved} disputed`, sub: 'Mrs Kamala takes custody', time: '10:45', state: 'done' as const },
      ]),
  ]
  return (
    <Screen role="donor" tab={tab} footer={done && <Button icon="heart" href={viewPath('donor', 'impact')}>View this handover’s impact</Button>}>
      <TopBar role="donor" title="Handover record" back={tab ? viewPath('donor', 'history') : '#/roles'} />
      {done ? (
        <>
          <Hero chip={b.transportRecovery === 'backupCollected' ? 'Collected by recipient' : 'Complete · 10:45 pm'}
            title={`${sum.received} items received`} art={['bag', 'bag']} artSize={52}>
            {sum.unresolved ? `${sum.unresolved} unresolved · Batch #214 · the same record for every role` : 'Batch #214 · the same record for every role'}
          </Hero>
          <Card><Timeline steps={steps} /></Card>
          <Note icon="spark">Every role sees the same record. Service time is pending until the recipient reports it.</Note>
        </>
      ) : (
        <Hero tone="amber" icon="clock" chip="In progress" title="No receipt yet">The record completes when the recipient confirms.</Hero>
      )}
    </Screen>
  )
}

export function Profile() {
  return (
    <Screen role="donor" tab="profile">
      <PageHead title="Profile" badge="Sample settings" />
      <ProfileHero tint="peach" initials="HH" name="Harbourline Hotel" sub="Colombo 03 · bakery surplus donor" badge="Verified donor" />
      <SectionLabel>Team</SectionLabel>
      <Facts tint="peach" rows={[
        ['user', 'Nuwan Perera · F&B manager', 'Sends estimates, counts and releases'],
        ['shield', 'Chef Ruwan · kitchen', 'Records item declarations and the good-until time'],
      ]} />
      <SectionLabel>Pickup</SectionLabel>
      <Facts tint="peach" rows={[
        ['home', 'Pickup point', 'Service entrance, Galle Road side'],
        ['clock', 'Usual count time', 'By 9:45 pm · release by 10:00 pm'],
        ['bag', 'Usual surplus', 'Pastries and rolls · Tue and Fri'],
      ]} />
      <SectionLabel>Food safety</SectionLabel>
      <Facts tint="peach" rows={[
        ['shield', 'Item declarations', 'Required for every item before release'],
        ['camera', 'Food photos', 'At the final count · bag photo optional'],
      ]} />
      <Button kind="secondary" href="#/roles">Switch role</Button>
      <p className={s.center}><Icon name="spark" size={13} />Editing settings is not part of this demo.</p>
    </Screen>
  )
}
