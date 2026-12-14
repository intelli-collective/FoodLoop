import { useState, type CSSProperties, type ReactNode } from 'react'
import { roles, type Role } from '../domain/batch'
import bag from '../assets/v5/bag.svg'
import croissant from '../assets/v5/croissant.svg'
import ringsAmber from '../assets/v5/ringsAmber.svg'
import ringsForest from '../assets/v5/ringsForest.svg'
import ringsInk from '../assets/v5/ringsInk.svg'
import ringsPeach from '../assets/v5/ringsPeach.svg'
import roll from '../assets/v5/roll.svg'
import { Icon, type IconName } from './icons'
import { goBack, viewPath } from './nav'
import { useShell } from './shell'
import s from './kit.module.css'

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

export type Tint = 'peach' | 'amber' | 'mint' | 'plain'
export type Food = 'croissant' | 'roll' | 'bag'
const foods: Record<Food, string> = { croissant, roll, bag }
export const roleTint: Record<Role, Tint> = { donor: 'peach', recipient: 'mint', volunteer: 'amber' }
const roleName: Record<Role, string> = { donor: 'Donor', recipient: 'Recipient', volunteer: 'Volunteer' }

export function FoodArt({ food, size }: { food: Food; size: number }) {
  return <img className={s.food} src={foods[food]} alt="" width={size} height={size} />
}

const tabs: Record<Role, readonly [view: string, label: string, icon: IconName][]> = {
  donor: [['', 'Home', 'home'], ['history', 'History', 'clock'], ['impact', 'Impact', 'heart'], ['profile', 'Profile', 'user']],
  recipient: [['', 'Offers', 'pot'], ['deliveries', 'Deliveries', 'clock'], ['profile', 'Profile', 'user']],
  volunteer: [['', 'Runs', 'bike'], ['crew', 'Crew', 'crew'], ['rewards', 'Rewards', 'trophy'], ['profile', 'Profile', 'user']],
}

export function BottomNav({ role, active }: { role: Role; active: string }) {
  return (
    <nav aria-label="Main" className={s.nav}>
      {tabs[role].map(([view, label, icon]) => (
        <a key={label} href={viewPath(role, view)} aria-current={active === view ? 'page' : undefined}>
          <span><Icon name={icon} size={22} width={active === view ? 1.9 : 1.6} /></span>
          {label}
        </a>
      ))}
    </nav>
  )
}

/** Sits above the product screens: what kind of session this is, who you are, and the way out. */
function SessionBar({ role }: { role: Role }) {
  const shell = useShell()
  const [asking, setAsking] = useState(false)
  if (!shell) return null
  // Resetting loses the night, so it takes a second, deliberate tap.
  if (asking) {
    return (
      <div className={s.session} role="group" aria-label="Reset tonight?">
        <span>Reset tonight and start again?</span>
        <div>
          <button type="button" autoFocus onClick={() => setAsking(false)}>Cancel</button>
          <button type="button" data-strong="" onClick={() => { setAsking(false); shell.onNewNight() }}>Yes, reset</button>
        </div>
      </div>
    )
  }
  return (
    <div className={s.session}>
      {shell.mode === 'free' ? (
        <nav aria-label="Test user">
          {roles.map(r => <a key={r} href={viewPath(r)} aria-current={r === role ? 'true' : undefined}>{roleName[r]}</a>)}
        </nav>
      ) : <span>Guided demo · {roleName[role]}</span>}
      <div>
        <button type="button" onClick={() => setAsking(true)}>Reset</button>
        <button type="button" onClick={shell.onExit}>{shell.mode === 'free' ? 'Exit' : 'Exit demo'}</button>
      </div>
    </div>
  )
}

/** One full phone screen: scrolling content, a sticky action area and the role's tab bar. */
export function Screen({ role, tab, children, footer, className }: {
  role?: Role; tab?: string; children: ReactNode; footer?: ReactNode; className?: string
}) {
  const shell = useShell()
  const newNight = shell?.finished && role && tab === ''
  return (
    <div className={cx(s.screen, role && s[role], className)}>
      {role && <SessionBar role={role} />}
      <main id="workspace" className={s.content}>{children}</main>
      {(footer || (role && tab !== undefined)) && (
        <div className={s.dock}>
          {(footer || newNight) && (
            <div className={s.footer}>
              {footer}
              {newNight && <Button kind="secondary" icon="spark" onClick={shell.onNewNight}>Start a new night</Button>}
            </div>
          )}
          {role && tab !== undefined && <BottomNav role={role} active={tab} />}
        </div>
      )}
    </div>
  )
}

export function BackButton({ href }: { href: string }) {
  return (
    <a className={s.round} href={href} aria-label="Back" onClick={e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault()
      goBack(href)
    }}><Icon name="chevronLeft" size={19} /></a>
  )
}

export function TopBar({ role, title, back, plain }: { role: Role; title: string; back: string; plain?: boolean }) {
  return (
    <header className={s.topbar}>
      <BackButton href={back} />
      <div>
        <p>{title}</p>
        {!plain && <span className={cx(s.who, s[role + 'Dot'])}><i />{roleName[role]} · Batch #214</span>}
      </div>
      <span />
    </header>
  )
}

export function Title({ children }: { children: ReactNode }) {
  return <h1 id="screen-title" tabIndex={-1} className={s.pageTitle}>{children}</h1>
}

export function PageHead({ title, badge }: { title: string; badge?: string }) {
  return (
    <header className={s.pageHead}>
      <Title>{title}</Title>
      {badge && <span className={s.badge}>{badge}</span>}
    </header>
  )
}

export type HeroTone = 'forest' | 'ink' | 'amber' | 'peach'
const rings: Record<HeroTone, string> = { forest: ringsForest, ink: ringsInk, amber: ringsAmber, peach: ringsPeach }

export function Hero({ tone = 'forest', icon, chip, title, children, art, artSize = 58, under }: {
  tone?: HeroTone; icon?: IconName; chip?: string; title: ReactNode; children?: ReactNode
  art?: readonly Food[]; artSize?: number; under?: boolean
}) {
  const Heading = under ? 'h2' : 'h1'
  return (
    <section className={cx(s.hero, s[tone])}>
      <img className={s.rings} src={rings[tone]} alt="" />
      <div className={s.heroBody}>
        {(icon || chip) && (
          <div className={s.heroMeta}>
            {icon && <span className={s.heroIcon}><Icon name={icon} size={22} /></span>}
            {chip && <span className={s.heroChip}><i />{chip}</span>}
          </div>
        )}
        <Heading {...(under ? { className: s.under } : { id: 'screen-title', tabIndex: -1 })}>{title}</Heading>
        {children && <p>{children}</p>}
      </div>
      {art && <div className={s.heroArt}>{art.map((food, i) => <FoodArt key={i} food={food} size={artSize} />)}</div>}
    </section>
  )
}

export function Card({ children, tight, className, style }: {
  children: ReactNode; tight?: boolean; className?: string; style?: CSSProperties
}) {
  return <div className={cx(s.card, tight && s.tight, className)} style={style}>{children}</div>
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <h2 className={s.sectionLabel}>{children}</h2>
}

export function IconTile({ icon, tint = 'plain', size = 36 }: { icon: IconName; tint?: Tint; size?: number }) {
  return (
    <span className={cx(s.tile, s[tint])} style={{ '--size': `${size / 16}rem` } as CSSProperties}>
      <Icon name={icon} size={Math.round(size / 2)} width={1.7} />
    </span>
  )
}

export function Avatar({ initials, tint = 'amber', size = 40, bike }: {
  initials: string; tint?: Tint | 'forest'; size?: number; bike?: boolean
}) {
  return (
    <span className={s.avatarWrap}>
      <span className={cx(s.avatar, s[tint])} style={{ '--size': `${size / 16}rem` } as CSSProperties}>{initials}</span>
      {bike && <span className={s.avatarBadge}><Icon name="bike" size={10} width={2.4} /></span>}
    </span>
  )
}

/** Divided list of small-label / value facts. */
export function Facts({ tint, rows }: {
  tint: Tint; rows: readonly (readonly [icon: IconName, label: string, value: ReactNode, go?: string | (() => void)])[]
}) {
  return (
    <Card className={s.facts}>
      {rows.map(([icon, label, value, go]) => {
        const body = (
          <>
            <IconTile icon={icon} tint={tint} size={34} />
            <span><small>{label}</small><span>{value}</span></span>
            {go && <span className={s.chevron}><Icon name="chevronRight" size={16} /></span>}
          </>
        )
        if (typeof go === 'string') return <a key={label} className={s.fact} href={go}>{body}</a>
        if (go) return <button type="button" key={label} className={s.fact} onClick={go}>{body}</button>
        return <div key={label} className={s.fact}>{body}</div>
      })}
    </Card>
  )
}

/** Title and supporting line with an optional leading visual and trailing value. */
export function Row({ lead, title, sub, end, href, onClick, chevron }: {
  lead?: ReactNode; title: ReactNode; sub?: ReactNode; end?: ReactNode
  href?: string; onClick?: () => void; chevron?: boolean
}) {
  const body = (
    <>
      {lead}
      <span className={s.rowText}><b>{title}</b>{sub && <small>{sub}</small>}</span>
      {end}
      {chevron && <span className={s.chevron}><Icon name="chevronRight" size={16} /></span>}
    </>
  )
  if (href) return <a className={s.row} href={href}>{body}</a>
  if (onClick) return <button type="button" className={s.row} onClick={onClick}>{body}</button>
  return <div className={s.row}>{body}</div>
}

export function Rows({ children }: { children: ReactNode }) {
  return <Card className={s.rows}>{children}</Card>
}

export function FoodRow({ food, title, sub, count }: {
  food: 'croissant' | 'roll'; title: string; sub: string; count: ReactNode
}) {
  return (
    <div className={s.row}>
      <span className={cx(s.foodTile, s[food])}><FoodArt food={food} size={34} /></span>
      <span className={s.rowText}><b>{title}</b><small>{sub}</small></span>
      <span className={s.count}>{count}</span>
    </div>
  )
}

const clamp = (text: string, min: number, max: number) =>
  Math.min(max, Math.max(min, Math.round(Number(text)) || 0))

/** A whole number the person can type or step. Always reports a value inside the limits. */
export function NumberField({ label, value, min = 1, max, onChange }: {
  label: string; value: number; min?: number; max: number; onChange: (value: number) => void
}) {
  const [typing, setTyping] = useState<string | null>(null)
  const set = (text: string) => onChange(clamp(text, min, max))
  return (
    <span className={s.number}>
      <button type="button" aria-label={`Fewer ${label}`} disabled={value <= min}
        onClick={() => set(String(value - 1))}><Icon name="minus" size={16} /></button>
      <input type="number" inputMode="numeric" min={min} max={max} aria-label={`Number of ${label}`}
        value={typing ?? value} onBlur={() => setTyping(null)}
        onChange={e => { setTyping(e.target.value); set(e.target.value) }} />
      <button type="button" aria-label={`More ${label}`} disabled={value >= max}
        onClick={() => set(String(value + 1))}>+</button>
    </span>
  )
}

export function Pill({ children, tone = 'mint', icon }: {
  children: ReactNode; tone?: 'mint' | 'amber' | 'plain' | 'forest'; icon?: IconName
}) {
  return <span className={cx(s.pill, s['pill-' + tone])}>{icon && <Icon name={icon} size={14} />}{children}</span>
}

export function Stepper({ labels, done }: { labels: readonly string[]; done: number }) {
  return (
    <Card className={s.stepper}>
      <ol>
        {labels.map((label, i) => (
          <li key={label} data-state={i < done ? 'done' : i === done ? 'now' : 'todo'}
            aria-current={i === done ? 'step' : undefined}>
            <span>{i < done && <Icon name="check" size={12} width={2.4} />}</span>{label}
          </li>
        ))}
      </ol>
    </Card>
  )
}

export type Step = Readonly<{
  title: string; sub: string; time?: string; state: 'done' | 'now' | 'todo' | 'bad'
}>

export function Timeline({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className={s.timeline}>
      {steps.map(step => (
        <li key={step.title} data-state={step.state}>
          <i />
          <span><b>{step.title}</b><small>{step.sub}</small></span>
          {step.time && <time>{step.time}</time>}
        </li>
      ))}
    </ol>
  )
}

export function Note({ icon = 'shield', children }: { icon?: IconName; children: ReactNode }) {
  return <p className={s.note}><Icon name={icon} size={15} /><span>{children}</span></p>
}

export function Callout({ tone = 'amber', icon = 'shield', children }: {
  tone?: 'amber' | 'mint' | 'peach'; icon?: IconName; children: ReactNode
}) {
  return (
    <div className={cx(s.callout, s['callout-' + tone])}>
      <span><Icon name={icon} size={16} /></span><div>{children}</div>
    </div>
  )
}

type ButtonProps = {
  children: ReactNode; icon?: IconName; onClick?: () => void; href?: string
  kind?: 'primary' | 'secondary' | 'danger'; disabled?: boolean; compact?: boolean
}

export function Button({ children, icon, onClick, href, kind = 'primary', disabled, compact }: ButtonProps) {
  const className = cx(s.button, s[kind], compact && s.compact)
  const body = <>{icon && <Icon name={icon} size={19} width={1.9} />}{children}</>
  if (href) return <a className={className} href={href}>{body}</a>
  return <button type="button" className={className} onClick={onClick} disabled={disabled}>{body}</button>
}

export function ButtonPair({ children }: { children: ReactNode }) {
  return <div className={s.pair}>{children}</div>
}

export function TextLink({ children, href, onClick, warn, strong }: {
  children: ReactNode; href?: string; onClick?: () => void; warn?: boolean; strong?: boolean
}) {
  const className = cx(s.textLink, warn && s.warn, strong && s.strong)
  const body = <>{children}<Icon name="chevronRight" size={14} width={2} /></>
  if (href) return <a className={className} href={href}>{body}</a>
  return <button type="button" className={className} onClick={onClick}>{body}</button>
}

/** Stands in for the other person in this single-device build. */
export function Handoff({ children, to, view, onClick }: {
  children: ReactNode; to?: Role; view?: string; onClick?: () => void
}) {
  const shell = useShell()
  if (to && shell?.mode === 'free') {
    return <p className={s.waiting}>Next step: {roleName[to]}. Switch user at the top.</p>
  }
  const body = <><em>DEMO</em>{children}<Icon name="chevronRight" size={14} width={2.2} /></>
  if (to) return <a className={s.handoff} href={viewPath(to, view)} onClick={onClick}>{body}</a>
  return <button type="button" className={s.handoff} onClick={onClick}>{body}</button>
}

export function Segmented({ items }: {
  items: readonly { label: ReactNode; active: boolean; href?: string }[]
}) {
  return (
    <div className={s.segmented}>
      {items.map((item, i) => item.href && !item.active
        ? <a key={i} href={item.href}>{item.label}</a>
        : <span key={i} aria-current={item.active ? 'true' : undefined}>{item.label}</span>)}
    </div>
  )
}

export function ProfileHero({ initials, name, sub, badge, tint = 'amber' }: {
  initials: string; name: string; sub: string; badge: string; tint?: Tint
}) {
  return (
    <section className={cx(s.hero, s.forest, s.profileHero)}>
      <img className={s.rings} src={ringsForest} alt="" />
      <span className={cx(s.profileMark, s[tint])}>{initials}</span>
      <div className={s.heroBody}>
        <h2>{name}</h2>
        <p>{sub}</p>
        <span className={s.heroChip}><Icon name="check" size={13} width={2.2} />{badge}</span>
      </div>
    </section>
  )
}
