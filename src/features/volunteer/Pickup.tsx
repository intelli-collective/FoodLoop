import { useState } from 'react'
import { listed, loadAllergens } from '../../domain/allergens'
import { canPickup, total } from '../../domain/selectors'
import mapRoute from '../../assets/v5/mapRoute.svg'
import { Icon } from '../../ui/icons'
import {
  Button, Card, FoodArt, Handoff, Hero, IconTile, Note, Pill, Row, Rows, Screen, TextLink, TopBar,
} from '../../ui/kit'
import { viewPath } from '../../ui/nav'
import { Stops } from './Run'
import { load, type VolunteerProps } from './shared'
import s from './volunteer.module.css'


export function Go({ batch: b, send, go }: VolunteerProps) {
  const [contact, setContact] = useState('')
  const q = load(b)
  return (
    <Screen role="volunteer" className={s.mapScreen} footer={<Button icon="bag" onClick={() => go('scan')}>I’m at the hotel</Button>}>
      <div className={s.routeMap}>
        <img src={mapRoute} alt="Navigation map: you are near Galle Road, 12 minutes from Harbourline Hotel" />
        <div className={s.turn}>
          <span><Icon name="turn" size={26} width={2.2} /></span>
          <div><b>400 m</b><small>Turn right onto Galle Road</small></div>
        </div>
      </div>
      <div className={s.sheet}>
        <span className={s.grip} />
        <div className={s.goHead}>
          <div>
            <p><i />Go now</p>
            <h1 id="screen-title" tabIndex={-1}>12 min <span>· 3.4 km</span></h1>
          </div>
          <Pill tone="amber" icon="clock">Pick up by 10:30 pm</Pill>
        </div>
        <Card className={s.runCard}>
          <Stops pickup="Service entrance · ask for Nuwan" pickupTime="10:12" drop="Side door · receives until 11:00 pm" dropTime="10:40" />
          <div className={s.bagLine}>
            <FoodArt food="bag" size={36} />
            <div><b>2 sealed bags</b><small>{q.pastries} pastries · {q.rolls} rolls · good until 8 am</small><em>Contains {listed(loadAllergens(b).contains)}</em></div>
          </div>
        </Card>
        <div className={s.contacts}>
          {([['phone', 'Donor'], ['phone', 'Recipient'], ['chat', 'WhatsApp']] as const).map(([icon, label]) => (
            <button type="button" key={label} onClick={() => setContact(label)}><Icon name={icon} size={16} />{label}</button>
          ))}
        </div>
        <p className={s.simulated} role="status">
          {contact ? `${contact} contact is simulated. Nothing was dialled or sent.` : 'Calls are simulated.'}
        </p>
        <TextLink warn onClick={() => send({ type: 'withdrawRoute' })}>Can’t continue tonight?</TextLink>
      </div>
    </Screen>
  )
}

export function Scan({ batch: b, send }: VolunteerProps) {
  const q = load(b)
  const first = b.scans.includes('214-1')
  const second = b.scans.includes('214-2')
  const count = b.scans.length
  const next = first ? '214-2' : '214-1'
  const bag = (label: string, items: string, done: boolean) => (
    <div data-done={done ? '' : undefined}>
      {done ? <i><Icon name="check" size={14} width={2.4} /></i> : <FoodArt food="bag" size={28} />}
      <span><b>{label}</b>{items}{!done && ' · not scanned'}</span>
    </div>
  )
  return (
    <Screen role="volunteer" tab="" footer={<>
      {count < 2
        ? <Handoff onClick={() => send({ type: 'scan', id: next })}>Scan bag {first ? 2 : 1}</Handoff>
        : <Button icon="check" disabled={!canPickup(b)} onClick={() => send({ type: 'pickup' })}>Confirm pickup of 2 bags</Button>}
      <TextLink warn href={viewPath('volunteer', 'help')}>Problem with a bag or label?</TextLink>
    </>}>
      <TopBar role="volunteer" title="Scan the bags" back={viewPath('volunteer', 'go')} />
      <div className={s.viewfinder}>
        <span>Simulated scan</span>
        <FoodArt food="bag" size={96} />
        <p>{count < 2 ? `Point at the label on bag ${first ? 2 : 1}` : 'Both labels match this release'}</p>
      </div>
      <Card>
        <div className={s.scanHead}>
          <h1 id="screen-title" tabIndex={-1} aria-live="polite">{count} of 2 scanned</h1>
          <Pill tone="amber">Pickup not confirmed</Pill>
        </div>
        <div className={s.scanBags}>
          {bag('Bag 1', `${q.pastries} pastries`, first)}
          {bag('Bag 2', `${q.rolls} rolls`, second)}
        </div>
      </Card>
    </Screen>
  )
}

export function BagHelp() {
  const back = viewPath('volunteer', 'scan')
  return (
    <Screen role="volunteer" tab="" footer={<Button kind="secondary" href={back}>Back to scanning</Button>}>
      <TopBar role="volunteer" title="Bag problem" back={back} />
      <Hero tone="amber" icon="bag" chip="Bag check" title="Don’t take a bag that doesn’t match">
        Pickup stays unconfirmed until both bags match.
      </Hero>
      <Rows>
        <Row title="Label won’t scan" sub="Nuwan reads the code aloud; you type 214-2 (simulated)" />
        <Row title="Same bag scanned twice" sub="Counts once. Scan the other bag." />
        <Row title="Wrong batch" sub="Hand it back. Nuwan checks the release." />
        <Row title="Seal open or damaged" sub="Leave it with Nuwan. He re-packs or keeps it." />
      </Rows>
      <Note>Every case is recorded with who acted and when.</Note>
    </Screen>
  )
}

export function Carrying({ batch: b }: VolunteerProps) {
  const q = load(b)
  return (
    <Screen role="volunteer" tab="" footer={<Handoff to="recipient">Recipient sees it coming</Handoff>}>
      <TopBar role="volunteer" title="On the way" back="#/roles" />
      <Hero chip="Pickup confirmed 10:12 pm" title="You have 2 bags" art={['bag', 'bag']} artSize={52}>
        {q.pastries} pastries · {q.rolls} rolls ({total(q)} items). You are responsible until the recipient confirms.
      </Hero>
      <Card>
        <Row lead={<IconTile icon="home" />} title="Temple Community Kitchen" sub="Side door · receives until 11:00 pm" end={<Pill>ETA 10:40</Pill>} />
        <Row lead={<IconTile icon="clock" />} title="Good until 8:00 am Wed" sub="Keep bags sealed and upright" />
        <Row lead={<IconTile icon="phone" />} title="Can’t continue?" sub="Stop safely and call the night operator (simulated relay)" />
      </Card>
    </Screen>
  )
}

