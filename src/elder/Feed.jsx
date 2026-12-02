import { useState } from 'react'
import { useStore } from '../lib/store'
import { useFeed, has } from '../lib/almanac'
import { useT } from '../lib/i18n'
import { activities as localActivities } from '../lib/content'

export function Badges({ item }) {
  const t = useT()
  const list = []
  if (has(item, 'urgente')) list.push(['urgent', t('badge.urgent')])
  if (has(item, 'al-chiuso')) list.push(['', t('badge.indoor')])
  if (has(item, 'all-aperto')) list.push(['', t('badge.outdoor')])
  if (!list.length) return null
  return (
    <span className="badges">
      {list.map(([k, label]) => (
        <span key={label} className={`badge ${k ? 'badge-' + k : ''}`}>{label}</span>
      ))}
    </span>
  )
}

export function kindOf(item) {
  return ['anti-truffe', 'parrocchia', 'gruppi', 'attivita', 'benessere', 'notizie'].find((k) => item.tags.includes(k))
}

// Red banner: urgent WordPress posts + scams the coordinator broadcast.
export function AlertBanner() {
  const s = useStore()
  const t = useT()
  const feed = useFeed()
  const wpAlerts = feed.items.filter((i) => has(i, 'urgente', 'anti-truffe')).slice(0, 2)
  const scams = s.scams.filter((x) => x.status === 'broadcast').slice(0, 1)
  if (!wpAlerts.length && !scams.length) return null
  return (
    <>
      {scams.map((x) => (
        <div key={x.id} className="alert-banner" role="alert">
          <span className="label">{t('alert.label')}</span>
          <strong>{t('alert.scam', { kind: x.kind.toLowerCase() })}</strong>
        </div>
      ))}
      {wpAlerts.map((i) => (
        <div key={i.id} className="alert-banner" role="alert">
          <span className="label">{t('alert.label')}</span>
          <strong>{i.title}</strong>
          {i.intro && <span>{i.intro}</span>}
        </div>
      ))}
    </>
  )
}

function NewsItem({ item }) {
  const t = useT()
  const [open, setOpen] = useState(false)
  const kind = kindOf(item)
  return (
    <li>
      <span className="kind">{kind ? t('kind.' + kind) : ''}</span>
      <span className="ntitle">{item.title}</span>
      <Badges item={item} />
      {open && (
        <div className="news-body">
          {item.intro && <p>{item.intro}</p>}
          {item.sections.map((x, i) => (
            <div key={i}>
              {x.heading && <h3>{x.heading}</h3>}
              <p>{x.body}</p>
            </div>
          ))}
          {item.note && <p className="muted small">{item.note}</p>}
        </div>
      )}
      <button className="more" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? t('news.close') : t('news.read')}
      </button>
    </li>
  )
}

export function NewsList() {
  const s = useStore()
  const t = useT()
  const feed = useFeed()
  const news = feed.items.filter((i) => has(i, 'notizie', 'benessere') && !has(i, 'urgente', 'anti-truffe')).slice(0, 4)
  if (feed.status !== 'live' || news.length === 0) return null
  const place = [s.settings.block, s.settings.city].filter(Boolean).join(', ')
  return (
    <section className="sect">
      <h2 className="sect-title">{t('news.title')}</h2>
      {place && <p className="muted small">{place}</p>}
      <ul className="news">
        {news.map((i) => (
          <NewsItem key={i.id} item={i} />
        ))}
      </ul>
    </section>
  )
}

// Activities: from WordPress (attivita, gruppi, parrocchia) when available,
// otherwise the built-in demo list.

export function useActivityList() {
  const t = useT()
  const feed = useFeed()
  const wp = feed.items
    .filter((i) => has(i, 'attivita', 'gruppi', 'parrocchia'))
    .map((i) => ({
      id: i.id,
      kind: kindOf(i),
      title: i.title,
      when: i.when,
      where: i.where,
      with: i.intro,
      item: i,
    }))
  if (feed.status === 'live' && wp.length) return wp
  return localActivities(t.lang).map((a) => ({ ...a, kind: 'attivita', item: null }))
}
