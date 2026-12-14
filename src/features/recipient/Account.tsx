import { allergensOf, listed } from '../../domain/allergens'
import type { Allergens } from '../../domain/batch'
import { canPrepareGuestNotice, total } from '../../domain/selectors'
import { Icon } from '../../ui/icons'
import {
  Button, Card, Facts, Hero, Note, PageHead, ProfileHero, Screen, SectionLabel, TopBar,
} from '../../ui/kit'
import { viewPath } from '../../ui/nav'
import type { RecipientProps } from './shared'
import s from './recipient.module.css'

const profile = viewPath('recipient', 'profile')

export function Profile() {
  return (
    <Screen role="recipient" tab="profile">
      <PageHead title="Profile" badge="Sample settings" />
      <ProfileHero tint="mint" initials="TK" name="Temple Community Kitchen" sub="Colombo 10 · contact Mrs Kamala" badge="Verified recipient" />
      <SectionLabel>Receiving</SectionLabel>
      <Facts tint="mint" rows={[
        ['clock', 'Usual receiving window', '10:15–11:00 pm · side door'],
        ['bag', 'Storage', 'Shelf for about 30 pastries and 20 rolls · 25 tonight with a spare shelf (sample)'],
        ['heart', 'Food we accept', 'Vegetarian · eggs are fine'],
      ]} />
      <SectionLabel>If no volunteer comes</SectionLabel>
      <Facts tint="mint" rows={[['home', 'Default backup', 'Hotel keeps it chilled · we collect by 7:30 am']]} />
      <SectionLabel>Tools</SectionLabel>
      <Facts tint="mint" rows={[
        ['crew', 'Guest notice', 'Tell guests when food is served', viewPath('recipient', 'guests')],
        ['chat', 'SMS mode', 'Use FoodLoop from a basic phone', viewPath('recipient', 'sms')],
      ]} />
      <Button kind="secondary" href="#/roles">Switch role</Button>
    </Screen>
  )
}

const guestLine = ({ contains, may }: Allergens) =>
  `contain ${listed(contains)}${may.length ? ` and may contain ${listed(may)}` : ''}.`

export function Guests({ batch: b, send, go }: RecipientProps) {
  const ready = canPrepareGuestNotice(b)
  const got = b.receipt?.accepted
  const share = (channel: 'print' | 'sms') => {
    send({ type: 'prepareGuestNotice', channel })
    go('shared')
  }
  return (
    <Screen role="recipient" tab="profile">
      <TopBar role="recipient" title="Guest notice" back={profile} />
      <Hero tone={ready ? 'forest' : 'amber'} icon="crew" chip={ready ? 'Draft' : 'Upcoming'}
        title={ready ? 'Tell guests when food is served' : 'Nothing to share yet'}>
        Prepare after a delivery is received and you know the service time. Guests never need an account, proof of need or a photo.
      </Hero>
      <Card>
        <h2 className={s.cardTitle}>Service you plan (sample)</h2>
        <p className={s.small}>Breakfast · 7:30 am Wed · side door</p>
        <p className={s.lang}>English</p>
        <p className={s.notice}>
          Free bakery food at breakfast, 7:30 am, side door.
          {!!got?.pastries && ` Pastries ${guestLine(allergensOf(b, 'pastries'))}`}
          {!!got?.rolls && ` Rolls ${guestLine(allergensOf(b, 'rolls'))}`} Ask staff about allergens.
        </p>
      </Card>
      <SectionLabel>How to share</SectionLabel>
      <Button kind="secondary" icon="download" disabled={!ready} onClick={() => share('print')}>Print only</Button>
      <Button kind="secondary" icon="chat" disabled={!ready} onClick={() => share('sms')}>SMS 24 opted-in</Button>
    </Screen>
  )
}

export function Shared({ batch: b, send, go }: RecipientProps) {
  if (!b.noticeChannel) return <Guests batch={b} send={send} go={go} />
  const print = b.noticeChannel === 'print'
  return (
    <Screen role="recipient" tab="profile" footer={<>
      <Button kind="secondary" href={viewPath('recipient', 'guests')}>Back to guest notice</Button>
      <Button kind="danger" onClick={() => { send({ type: 'withdrawGuestNotice' }); go('guests') }}>Withdraw notice</Button>
    </>}>
      <TopBar role="recipient" title="Notice shared" back={viewPath('recipient', 'guests')} />
      <Hero icon={print ? 'download' : 'chat'} chip="Done" title="Notice ready (simulated)" />
      <Facts tint="mint" rows={[
        print ? ['download', 'Print', 'A4 notice, large type'] : ['chat', 'SMS', '24 opted-in numbers · simulated, nothing was sent'],
        ['shield', 'Privacy', 'No guest names or photos are stored'],
        ['spark', 'Change', 'Edit or withdraw any time before service'],
      ]} />
    </Screen>
  )
}

export function Sms({ batch: b }: Pick<RecipientProps, 'batch'>) {
  const counted = total(b.counted) ? b.counted : { pastries: 30, rolls: 24 }
  const sent = total(b.approved) || 50
  const messages = [
    ['1 · Plan', '5:00 pm', '#214 Harbourline offers up to 30 pastries + 25 rolls tonight. Arrive 10:15–11:00 pm. Reply 1 YES, 2 LESS, 3 NO, 9 HELP', '2 LESS → a person calls to set a lower limit. 3 NO needs no reason.'],
    ['2 · Change', '9:45 pm', `#214 FINAL ${counted.pastries} pastries + ${counted.rolls} rolls, good until 8am. Reply 1 all ${total(counted)}, 2 call me to change, 3 NO`, 'Replies only count for this stage and batch.'],
    ['3 · Received', 'after arrival', `#214 Volunteer has ${sent} items. AFTER counting reply R${sent}, or R + the number counted, or 9 HELP`, 'An old reply (like “1” from 5 pm) can never confirm receipt.'],
  ]
  return (
    <Screen>
      <TopBar role="recipient" title="SMS mode" back={profile} />
      <Hero tone="ink" icon="chat" chip="SMS mode" title="Same decisions by text">
        For a recipient with a basic phone. Simulated; nothing is sent.
      </Hero>
      {messages.map(([step, time, text, help]) => (
        <Card key={step}>
          <div className={s.smsHead}><b>{step}</b><span>{time}</span></div>
          <p className={s.bubble}>{text}</p>
          <p className={s.small}>{help}</p>
        </Card>
      ))}
      <Note icon="spark">These are sample messages. No phone number is stored.</Note>
      <p className={s.center}><Icon name="shield" size={13} />The same safety checks apply by text.</p>
    </Screen>
  )
}
