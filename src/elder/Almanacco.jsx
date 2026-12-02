import { useEffect } from 'react'
import { useStore, checkInIfNeeded, hhmm, isToday, toggleJoin, ELDER_ID } from '../lib/store'
import { almanacFor } from '../lib/content'
import { useT } from '../lib/i18n'
import { useAlmanac } from '../lib/almanac'
import { Check, Arrow, Sun } from '../lib/icons'
import { ScreenHeader } from './ui'
import Geranio from './Geranio'
import { AlertBanner, NewsList, useActivityList } from './Feed'

// Opening the app IS the daily check-in. Nothing extra to remember.
export default function Almanacco({ go, openAlmanac }) {
  const s = useStore()
  const t = useT()
  const me = s.guests.find((g) => g.id === ELDER_ID)
  const a = almanacFor(t.lang)
  const wp = useAlmanac()
  const live = wp.status === 'live' ? wp.data : null
  const next = useActivityList()[0]
  const joined = s.joined.includes(next.id)
  const sos = s.emergencies.find((e) => e.guestId === ELDER_ID && e.status !== 'closed')
  const open = s.requests.find((r) => r.guestId === ELDER_ID && r.status !== 'done')

  useEffect(() => {
    if (!me.paused) checkInIfNeeded(ELDER_ID)
  }, [me.paused])

  const checkedIn = isToday(me.lastCheckIn)
  const body = live
    ? [live.title + '.', live.intro, ...live.sections.map((x) => `${x.heading}. ${x.body}`)]
    : [`${t('alm.proverb')}: ${a.proverb}`, `${t('alm.recipe')}: ${a.recipe.title}. ${a.recipe.text}`]
  const speakText = [
    `${a.weekday} ${a.day} ${a.month}.`,
    a.saint ? t('alm.saint', { saint: a.saint }) + '.' : '',
    ...body,
  ].join(' ')

  return (
    <>
      <ScreenHeader title={t('alm.title')} speakText={speakText} />

      <AlertBanner />

      {sos && (
        <div className="notice notice-sos" role="status">
          <p>
            <strong>{t('sos.notice', { time: hhmm(sos.createdAt) })}</strong>{' '}
            {sos.status === 'taken' ? t('sos.noticeTaken') : t('sos.noticeOpen')}
          </p>
        </div>
      )}

      {checkedIn && (
        <div className="notice notice-ok" role="status">
          <Check />
          <p>
            <strong>{t('alm.checked', { time: hhmm(me.lastCheckIn) })}</strong>{' '}
            {t('alm.checkedSub', { family: me.family.name, angel: me.angel })}
          </p>
        </div>
      )}
      {me.paused && (
        <div className="notice" role="status">
          <p>{t('alm.paused')}</p>
        </div>
      )}
      {open && (
        <button className="notice notice-help" onClick={() => go('campanello')}>
          <p>
            {open.status === 'accepted'
              ? t('alm.reqAccepted', { name: open.volunteer, eta: t(open.eta) })
              : t('alm.reqWaiting')}
          </p>
          <Arrow />
        </button>
      )}

      <Geranio />

      <header className="masthead">
        <span className="mast-day">{a.day}</span>
        <span className="mast-rest">
          <span className="mast-weekday">{a.weekday}</span>
          <span className="mast-month">{a.month}</span>
        </span>
      </header>
      {a.saint && <p className="saint">{t('alm.saint', { saint: a.saint })}</p>}

      {wp.status === 'loading' && <p className="muted">{t('alm.loading')}</p>}

      <section className="sect almanac-card">
        <p className="label">{t('alm.viewerTitle')}</p>
        {live ? (
          <>
            <h2 className="wp-title">{live.title}</h2>
            {live.intro && <p>{live.intro}</p>}
          </>
        ) : (
          wp.status === 'fallback' && <p className="proverb">{a.proverb}</p>
        )}
        <button className="btn btn-ink btn-block btn-tall" onClick={openAlmanac}>
          <Sun /> {t('alm.open')}
        </button>
      </section>

      {wp.status === 'fallback' && (
        <>
          <section className="sect">
            <h2 className="label">{t('alm.recipe')}</h2>
            <p className="sect-title">{a.recipe.title}</p>
            <p>{a.recipe.text}</p>
            <p className="muted small">{a.recipe.by}</p>
          </section>
        </>
      )}

      <NewsList />

      <section className="sect sect-event">
        <h2 className="label">{t('alm.nearby')}</h2>
        <p className="sect-title">{next.title}</p>
        <p>{[next.when, next.where].filter(Boolean).join('. ')}</p>
        <button
          className={`btn btn-block ${joined ? 'btn-ok' : 'btn-ink'}`}
          onClick={() => toggleJoin(next.id)}
          aria-pressed={joined}
        >
          {joined && <Check />}
          {joined ? t('joined') : t('join')}
        </button>
      </section>
    </>
  )
}
