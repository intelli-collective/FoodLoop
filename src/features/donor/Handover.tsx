import { useState, type ReactNode } from 'react'
import type { Quantity } from '../../domain/batch'
import { canRelease, canSubmitCount, summary, total } from '../../domain/selectors'
import { simulatedCount } from '../../scenarios/planning'
import { Icon } from '../../ui/icons'
import {
  Button, Callout, Card, Facts, FoodArt, FoodRow, Handoff, Hero, IconTile, Note, Pill, Row, Screen,
  SectionLabel, Segmented, TextLink, Timeline, TopBar,
} from '../../ui/kit'
import { viewPath } from '../../ui/nav'
import type { DonorProps } from './shared'
import s from './donor.module.css'

const home = viewPath('donor')

// The kitchen reserved up to these amounts, so a count cannot offer more.
const reserved = { pastries: 30, rolls: 25 } as const

const clamp = (text: string, max: number) => Math.min(max, Math.max(1, Math.round(Number(text)) || 1))

function Quantity({ label, text, max, onChange }: {
  label: string; text: string; max: number; onChange: (text: string) => void
}) {
  const value = clamp(text, max)
  return (
    <span className={s.stepper}>
      <button type="button" aria-label={`Fewer ${label}`} disabled={value <= 1}
        onClick={() => onChange(String(value - 1))}><Icon name="minus" size={16} /></button>
      <input type="number" inputMode="numeric" min={1} max={max} aria-label={`Number of ${label}`} value={text}
        onChange={e => onChange(e.target.value)} onBlur={() => onChange(String(value))} />
      <button type="button" aria-label={`More ${label}`} disabled={value >= max}
        onClick={() => onChange(String(value + 1))}>+</button>
    </span>
  )
}

const canCorrect = (b: DonorProps['batch']) => !!b.planning && !b.paused &&
  (b.phase === 'count' || b.phase === 'review' || b.phase === 'ready') &&
  b.transportRecovery !== 'backupPending' && b.transportRecovery !== 'backupFailed'

function CorrectLink({ batch: b, go }: Pick<DonorProps, 'batch' | 'go'>) {
  return canCorrect(b) ? <TextLink onClick={() => go('correct')}>Correct the count</TextLink> : null
}

export function Count({ batch: b, send, go, correcting = false }: DonorProps & { correcting?: boolean }) {
  const first = b.phase === 'reserved'
  const editable = first || correcting
  const start = first ? simulatedCount : b.counted
  const [draft, setDraft] = useState({ pastries: String(start.pastries), rolls: String(start.rolls) })
  const counted: Quantity = editable
    ? { pastries: clamp(draft.pastries, reserved.pastries), rolls: clamp(draft.rolls, reserved.rolls) }
    : b.counted
  const changed = counted.pastries !== b.counted.pastries || counted.rolls !== b.counted.rolls
  const record = () => first && send({ type: 'confirmCount', counted })
  const amount = (item: keyof Quantity) => editable
    ? <Quantity label={item} text={draft[item]} max={reserved[item]} onChange={text => setDraft({ ...draft, [item]: text })} />
    : b.counted[item]
  return (
    <Screen role="donor" footer={correcting ? <>
      <Button icon="check" disabled={!changed} onClick={() => { send({ type: 'reviseCount', counted }); go() }}>
        Save corrected count
      </Button>
      <TextLink onClick={() => go()}>Keep {total(b.counted)} items</TextLink>
    </> : <>
      <Button icon="shield" onClick={() => { record(); go('declare-pastries') }}>Review declarations</Button>
      <TextLink onClick={() => { record(); send({ type: 'pause' }) }}>Pause this batch</TextLink>
    </>}>
      {/* Once counting has started, home is this screen, so Back goes to History. */}
      <TopBar role="donor" title={correcting ? 'Correct the count' : 'Final count'}
        back={editable ? home : viewPath('donor', 'history')} />
      <Hero tone="ink" chip={correcting ? 'Correction' : 'Final count'} title="What’s left tonight?" art={['croissant', 'roll']}>
        {editable ? 'Set what is left, up to what the kitchen reserved' : 'Counted by Nuwan at 9:40 pm'}
      </Hero>
      <Card>
        <FoodRow food="croissant" title="Pastries" sub="Estimate 20–30" count={amount('pastries')} />
        <div className={s.divider} />
        <FoodRow food="roll" title="Rolls" sub="Estimate 15–25" count={amount('rolls')} />
        <div className={s.totalLine} role="status"><span>Counted</span><b>{total(counted)} items</b></div>
      </Card>
      {correcting && <Note>A changed count needs both declarations, a new volunteer hold and the kitchen’s approval again.</Note>}
      {!first && !correcting && <CorrectLink batch={b} go={go} />}
      <SectionLabel>Before release</SectionLabel>
      <Facts tint="peach" rows={[
        ['camera', 'Food photos', '2 taken · bag photo optional'],
        ['clock', 'Good until 8:00 am, Wed 9 Dec', 'Set by Chef Ruwan · never extended'],
        ['shield', 'Item declarations', '2 of 2 to review · Chef Ruwan',
          correcting ? undefined : () => { record(); go('declare-pastries') }],
      ]} />
    </Screen>
  )
}

const others = ['Fish', 'Crustaceans', 'Molluscs', 'Mustard', 'Celery', 'Lupin', 'Sulphites']
const records = {
  pastries: {
    contains: ['Gluten (wheat)', 'Milk', 'Eggs'],
    may: ['Tree nuts', 'Peanuts', 'Soy', 'Sesame'],
    absent: others,
    note: 'Chef Ruwan’s record. Nothing counts as absent until checked.',
    source: 'Recipe card + flour supplier label',
    checked: 'Checked by Chef Ruwan · 9:35 pm · almond pastries share the bench',
    footnote: 'The donor supplies this. FoodLoop does not test food or confirm cross-contact. Anything not verified holds that item.',
  },
  rolls: {
    contains: ['Gluten (wheat)', 'Sesame'],
    may: [],
    absent: ['Milk', 'Eggs', 'Peanuts', 'Tree nuts', 'Soy', ...others],
    note: 'Recorded by Chef Ruwan at 9:37 pm, after the label check.',
    source: 'Bakery recipe card + new roll labels',
    checked: 'Checked by Chef Ruwan · 9:37 pm',
    footnote: 'Saving keeps both records with the batch. The recipient sees them before accepting the final count.',
  },
}

function Tags({ title, tone, items, extra }: { title: string; tone: string; items: readonly string[]; extra?: ReactNode }) {
  return (
    <div className={s.tags} data-tone={tone}>
      <h2><i />{title} <span>({extra ? 1 : items.length})</span></h2>
      <ul>
        {extra ?? (items.length ? items.map(item => <li key={item}>{item}</li>) : <li data-none="">None</li>)}
      </ul>
    </div>
  )
}

export function Declarations({ batch: b, send, go, item }: DonorProps & { item: keyof Quantity }) {
  const record = records[item]
  const rolls = item === 'rolls'
  const count = b.counted[item]
  const done = (key: keyof Quantity) => b.declarations?.[key] === 'verified'
  const tab = (key: keyof Quantity, label: string) => ({
    active: item === key,
    href: viewPath('donor', `declare-${key}`),
    label: <><FoodArt food={key === 'rolls' ? 'roll' : 'croissant'} size={18} />{label}
      {done(key) ? <span className={s.ok}><Icon name="check" size={14} width={2.4} /></span> : <span className={s.todo}>to review</span>}</>,
  })
  return (
    <Screen role="donor" footer={
      rolls
        ? <Button icon="check" onClick={() => {
          send({ type: 'declare', item: 'rolls', status: 'verified' })
          go()
        }}>Save both declarations</Button>
        : <Button icon="chevronRight" onClick={() => {
          send({ type: 'declare', item: 'pastries', status: 'verified' })
          go('declare-rolls')
        }}>Review rolls</Button>
    }>
      <TopBar role="donor" title="Item declarations" back={viewPath('donor', rolls ? 'declare-pastries' : 'count')} />
      <Hero tone="amber" chip={`Item ${rolls ? 2 : 1} of 2`} title={`${rolls ? 'Rolls' : 'Pastries'} · ${count}`}
        art={[rolls ? 'roll' : 'croissant']} artSize={66}>{record.note}</Hero>
      <Segmented items={[tab('pastries', 'Pastries'), tab('rolls', 'Rolls')]} />
      <Card className={s.declaration}>
        <Tags title="Contains" tone="contains" items={record.contains} />
        <Tags title="May contain" tone="may" items={record.may} />
        <Tags title="Checked: not present" tone="absent" items={record.absent} />
        <Tags title="Not verified" tone="unknown" items={[]} />
      </Card>
      <Card tight>
        <Row lead={<IconTile icon="user" size={36} />} title={record.source} sub={record.checked} />
      </Card>
      <Note>{record.footnote}</Note>
    </Screen>
  )
}

export function OnHold({ batch: b, go }: DonorProps) {
  return (
    <Screen role="donor" footer={<Button icon="shield" onClick={() => go('declare-rolls')}>Review missing declaration</Button>}>
      <TopBar role="donor" title="Final count" back={viewPath('donor', 'count')} />
      <Hero tone="peach" icon="shield" chip="On hold" title="Required record missing" art={['roll']}>
        Rolls ({b.counted.rolls}): allergen declaration not verified, so they cannot be released.
      </Hero>
      <Card className={s.declaration}>
        <Tags title="Contains" tone="contains" items={[]} />
        <Tags title="May contain" tone="may" items={[]} />
        <Tags title="Checked: not present" tone="absent" items={[]} />
        <Tags title="Not verified" tone="unknown" items={[]} extra={<li data-hold="">All 14 allergens</li>} />
        <p className={s.small}>Nothing is treated as absent. Pastries are unaffected.</p>
      </Card>
      <Card tight>
        <Row lead={<IconTile icon="user" tint="amber" />} title="Who can fix it"
          sub="Chef Ruwan records the declaration. Going back keeps this hold." />
      </Card>
      <Note>Release stays unavailable until a recorded correction exists.</Note>
    </Screen>
  )
}

export function Verified({ batch: b, send, go }: DonorProps) {
  const sent = b.phase === 'review'
  return (
    <Screen role="donor" footer={
      sent ? <Handoff to="recipient">Switch to Mrs Kamala</Handoff>
        : !b.assignmentId ? <Handoff to="volunteer">A volunteer must hold the run first</Handoff>
          : <Button icon="chevronRight" disabled={!canSubmitCount(b)} onClick={() => send({ type: 'submitCount' })}>
            Send final count for review
          </Button>
    }>
      <TopBar role="donor" title="Final count" back={viewPath('donor', sent ? 'history' : 'declare-rolls')} />
      <Hero chip={sent ? 'Sent for review' : 'Both records saved'}
        title={sent ? `Waiting for Mrs Kamala to check ${total(b.counted)} items` : `${total(b.counted)} items ready for review`}
        art={['croissant', 'roll']}>
        Counted 9:40 pm · due by 9:45 pm
      </Hero>
      <Card>
        <FoodRow food="croissant" title="Pastries" sub="Bag 1 when released" count={b.counted.pastries} />
        <div className={s.divider} />
        <FoodRow food="roll" title="Rolls" sub="Bag 2 when released" count={b.counted.rolls} />
      </Card>
      <Card className={s.before}>
        <Row lead={<IconTile icon="shield" tint="mint" />} title="Declarations saved"
          sub="Pastries and rolls · Chef Ruwan, 9:35 and 9:37 pm" end={<Pill>2 of 2</Pill>} />
        <Row lead={<IconTile icon="camera" tint="mint" />} title="Food photos"
          sub="2 taken · bag photo skipped (optional)" end={<Pill>Done</Pill>} />
        <Row lead={<IconTile icon="clock" tint="mint" />} title="Good until 8:00 am, Wed 9 Dec" sub="Chef Ruwan · never extended" />
      </Card>
      <CorrectLink batch={b} go={go} />
      <Note icon="spark">Next: Mrs Kamala checks the final count. Nothing leaves until she accepts and you release.</Note>
    </Screen>
  )
}

const bags = (q: Quantity) => (
  <div className={s.bags}>
    <div><FoodArt food="bag" size={28} /><span><b>Bag 1</b>{q.pastries} pastries</span></div>
    <div><FoodArt food="bag" size={28} /><span><b>Bag 2</b>{q.rolls} rolls</span></div>
  </div>
)

export function Release({ batch: b, send, go }: DonorProps) {
  const sum = summary(b)
  const approved = b.approved!
  const blocked = !b.assigned ? 'No volunteer transport is assigned.'
    : !b.verified ? 'The item declarations are not verified.'
      : !b.windowFits ? 'The arrival would miss the receiving window.'
        : b.volunteerOffline ? 'Sanduni is offline, so dispatch is blocked.'
          : !canRelease(b) ? 'This batch cannot be released yet.' : ''
  return (
    <Screen role="donor" footer={<>
      <Button icon="check" disabled={!!blocked} onClick={() => send({ type: 'release' })}>
        Release {sum.approved} items to Sanduni
      </Button>
      <TextLink onClick={() => send({ type: 'pause' })}>Pause release</TextLink>
      <CorrectLink batch={b} go={go} />
    </>}>
      <TopBar role="donor" title="Release" back={viewPath('donor', 'history')} />
      <Callout icon="crew">
        <b>Mrs Kamala accepted {sum.approved} at 9:50 pm.</b>{' '}
        {sum.retained ? `Rolls ${b.counted.rolls} → ${approved.rolls}. Arrival window unchanged.` : 'The full count. Arrival window unchanged.'}
      </Callout>
      <Hero chip="Ready to release" title={`Release ${sum.approved} items`} art={['bag', 'bag']} artSize={52}>
        Only revision {b.revision} is released.{' '}
        {sum.retained ? `${sum.retained} rolls stay with you and are not counted.` : 'Nothing stays at the hotel.'}
      </Hero>
      <Card>
        {bags(approved)}
        <Row lead={<IconTile icon="clock" />} title="Recipient window 10:15–11:00 pm" sub="Pickup 10:00–10:30 pm · good until 8:00 am Wed" />
        <Row lead={<IconTile icon="bike" />} title={b.assigned ? 'Sanduni · held at 5:20 pm' : 'No volunteer yet'}
          sub={b.assigned ? 'Waiting for your release' : 'Release is blocked'} end={b.assigned && <Pill>Ready</Pill>} />
      </Card>
      {blocked
        ? <p role="status" className={s.blocked}><Icon name="shield" size={15} />{blocked}</p>
        : <Note>If capacity or the route changes again, release freezes until the new revision is reviewed.</Note>}
    </Screen>
  )
}

export function Released({ batch: b }: DonorProps) {
  const sum = summary(b)
  const carried = b.phase === 'carrying'
  return (
    <Screen role="donor" tab="" footer={carried
      ? <Handoff to="recipient">Switch to Mrs Kamala</Handoff>
      : <Handoff to="volunteer">Switch to Sanduni</Handoff>}>
      <TopBar role="donor" title="Tonight" back={viewPath('donor', 'history')} />
      <Hero chip={`Revision ${b.revision} released`}
        title={carried ? 'Picked up. Sanduni has both bags.' : 'Released. Sanduni is on her way.'} art={['bag', 'bag']} artSize={52}>
        {carried ? 'She is responsible until the recipient confirms.' : 'Have the 2 sealed bags ready at the service entrance.'}
      </Hero>
      <Card>
        <Timeline steps={[
          { title: `Mrs Kamala accepted ${sum.approved}`, sub: sum.retained ? `Rolls ${b.counted.rolls} → ${b.approved!.rolls}` : 'Full count', time: '9:50', state: 'done' },
          { title: `You released ${sum.approved} in 2 bags`, sub: sum.retained ? `${sum.retained} rolls stay with you` : 'Nothing retained', time: '9:55', state: 'done' },
          { title: 'Sanduni picks up', sub: carried ? 'Both bags scanned at the service entrance' : 'Expected · two bag scans at the service entrance', time: '10:12', state: carried ? 'done' : 'now' },
          { title: 'Recipient confirms receipt', sub: 'Expected · window 10:15–11:00 pm', time: '10:45', state: carried ? 'now' : 'todo' },
        ]} />
        <div className={s.divider} />
        <Row lead={<IconTile icon="bike" tint="amber" />} title="Sanduni · Crew UoM"
          sub={carried ? 'ETA at the kitchen 10:40 pm' : 'ETA at the hotel 10:05 pm · pickup by 10:30'} end={<Pill>En route</Pill>} />
      </Card>
    </Screen>
  )
}

export function Paused({ send }: DonorProps) {
  return (
    <Screen role="donor" footer={<Button icon="chevronRight" onClick={() => send({ type: 'resume' })}>Resume release</Button>}>
      <TopBar role="donor" title="Release paused" back={viewPath('donor', 'history')} />
      <Hero tone="amber" icon="clock" chip="Waiting" title="Release paused by Nuwan" />
      <Facts tint="peach" rows={[
        ['chat', 'Reason', 'Manual hold by the donor (no reason required)'],
        ['bike', 'Volunteer', 'Sanduni is told not to leave'],
        ['heart', 'Recipient', 'Mrs Kamala sees “Paused · waiting for donor”'],
        ['shield', 'Custody', 'Food stays with Harbourline Hotel'],
        ['clock', 'Deadline', 'Good until 8:00 am Wed · never extended'],
      ]} />
    </Screen>
  )
}

export function FindingVolunteer({ go }: DonorProps) {
  return (
    <Screen role="donor" tab="" footer={<>
      <Handoff onClick={() => go('expired')}>Let both offers expire</Handoff>
      <Button kind="secondary" onClick={() => go('tonight')}>Keep waiting · back to home</Button>
    </>}>
      <TopBar role="donor" title="Finding a volunteer" back={viewPath('donor', 'tonight')} />
      <Hero tone="amber" icon="crew" chip="Finding a volunteer" title="No one has said yes yet">
        One request is open at a time, so only one pickup can ever be assigned.
      </Hero>
      <Card>
        <Timeline steps={[
          { title: 'Sanduni can’t make it', sub: 'Declined in the app · no penalty', time: '5:15', state: 'bad' },
          { title: 'Offered to Kasun · 2.1 km', sub: 'Pending · 15 min to reply', time: '5:16', state: 'now' },
          { title: 'Then Dilan · 3.0 km', sub: 'Only if Kasun does not reply', time: '5:31', state: 'todo' },
          { title: 'Then the recipient’s backup', sub: 'Hotel keeps it chilled · collect by 7:30 am', time: '5:46', state: 'todo' },
        ]} />
      </Card>
      <Note icon="spark">Simulated rule: 15 minutes per volunteer, closest first. A late reply after expiry cannot create a second pickup.</Note>
    </Screen>
  )
}

export function BackupPending({ batch: b }: DonorProps) {
  const failed = b.transportRecovery === 'backupFailed'
  return (
    <Screen role="donor" tab="" footer={b.transportRecovery
      ? <Button icon="chevronRight" href={viewPath('recipient')}>{failed ? 'See the kitchen’s view' : 'Tell the recipient'}</Button>
      : <Button kind="secondary" href={viewPath('donor', 'tonight')}>Back to home</Button>}>
      <TopBar role="donor" title={failed ? 'Not donated' : 'Backup pending'} back={viewPath('donor', 'tonight')} />
      <Hero tone={failed ? 'ink' : 'amber'} icon="clock" chip={failed ? 'Closed' : 'Waiting'}
        title={failed ? 'Not donated · the food stays with you' : 'No volunteer. The recipient’s backup applies.'} />
      <Facts tint="peach" rows={[
        ['crew', 'Offers', 'Kasun: expired 5:31 · Dilan: cancelled 5:46 · no pickup open'],
        ['home', 'Backup', failed ? 'Temple cannot collect' : 'Temple collects from the hotel by 7:30 am Wed (chosen at 5:12 pm)'],
        ['shield', 'Custody', 'Harbourline keeps it chilled and stays responsible'],
        ['bag', 'Quantity', b.approved ? `${total(b.approved)} items accepted` : 'Provisional until the 9:40 pm count'],
        ['trophy', 'Credit', 'No volunteer credit for self-collection'],
      ]} />
    </Screen>
  )
}

export function Closed({ batch: b }: DonorProps) {
  const [chip, title] = b.phase === 'declined' ? ['Closed', 'The kitchen said not tonight. The offer is closed.']
    : b.phase === 'refused' ? ['Refused', 'Delivery refused · 0 accepted']
      : ['Cancelled 9:50 pm', 'The kitchen closes early. Nothing leaves the hotel.']
  return (
    <Screen role="donor" tab="" footer={<Button kind="secondary" href={viewPath('donor', 'history')}>View history</Button>}>
      <TopBar role="donor" title="Tonight" back={home + '/history'} />
      <Hero tone="ink" icon="home" chip={chip} title={title} />
      <Facts tint="peach" rows={[
        ['shield', 'Custody', b.phase === 'refused' ? 'Bags stay sealed with Sanduni; the night operator contacts you' : 'Food stays with Harbourline Hotel'],
        ['bike', 'Volunteer', b.phase === 'refused' ? 'No extra credit · no penalty' : 'No run is created · no penalty'],
        ['check', 'Record', 'Kept for every role'],
      ]} />
    </Screen>
  )
}

