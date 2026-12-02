import { useState } from 'react'
import { useStore, sendRequest, closeRequest, ELDER_ID, hhmm } from '../lib/store'
import { helpOptions } from '../lib/content'
import { useT } from '../lib/i18n'
import { canListen, listen } from '../lib/speech'
import { Mic, Check, Arrow } from '../lib/icons'
import { ScreenHeader } from './ui'

// The Call Bell: one tap to ask the neighbourhood for a hand.
export default function Campanello() {
  const s = useStore()
  const t = useT()
  const open = s.requests.find((r) => r.guestId === ELDER_ID && r.status !== 'done')
  const [listening, setListening] = useState(false)
  const [heard, setHeard] = useState('')
  const options = helpOptions(t.lang)

  const startVoice = () => {
    setHeard('')
    setListening(true)
    listen(setHeard, () => setListening(false), t.locale)
  }

  if (open) {
    const accepted = open.status === 'accepted'
    const status = accepted ? t('bell.accepted', { name: open.volunteer, eta: t(open.eta) }) : t('bell.waiting')
    return (
      <>
        <ScreenHeader title={t('bell.title')} speakText={`${open.text}. ${status}`} />
        <section className={`status ${accepted ? 'status-ok' : 'status-wait'}`} role="status" aria-live="polite">
          <p className="label">{t('bell.yourRequest', { time: hhmm(open.createdAt) })}</p>
          <p className="sect-title">{open.text}</p>
          <p className="status-line">
            {accepted ? <Check /> : <span className="pulse" aria-hidden="true" />}
            {status}
          </p>
        </section>
        <button className="btn btn-line btn-block" onClick={() => closeRequest(open.id)}>
          {accepted ? t('bell.done') : t('bell.cancel')}
        </button>
      </>
    )
  }

  return (
    <>
      <ScreenHeader title={t('bell.title')} speakText={`${t('bell.lead')} ${options.join(', ')}.`} />
      <p className="lead">{t('bell.lead')}</p>

      <ul className="choices">
        {options.map((o) => (
          <li key={o}>
            <button className="choice" onClick={() => sendRequest(ELDER_ID, o)}>
              <span>{o}</span>
              <Arrow />
            </button>
          </li>
        ))}
      </ul>

      {canListen() && (
        <div className="voice">
          <button className="btn btn-ink btn-block btn-tall" onClick={startVoice} disabled={listening}>
            <Mic /> {listening ? t('bell.listening') : t('bell.voice')}
          </button>
          {heard && (
            <>
              <p className="heard">“{heard}”</p>
              <button className="btn btn-ok btn-block" onClick={() => sendRequest(ELDER_ID, heard)}>
                {t('bell.sendThis')}
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
