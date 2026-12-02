import { useState } from 'react'
import { useStore, raiseEmergency, ELDER_ID } from '../lib/store'
import { useT } from '../lib/i18n'
import { Phone, Close } from '../lib/icons'
import { useClosing } from './ui'

// Round SOS button: opens a confirmation screen, so a pocket tap does nothing.
export function SosButton({ onOpen }) {
  const t = useT()
  return (
    <div className="sos-dock">
      <button className="sos-btn" onClick={onOpen} aria-label={t('sos.label')}>
        SOS
      </button>
    </div>
  )
}

export function SosSheet({ onClose }) {
  const s = useStore()
  const t = useT()
  const me = s.guests.find((g) => g.id === ELDER_ID)
  const [closing, close] = useClosing(onClose, 220)
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  return (
    <div className={`sos-screen ${closing ? 'is-closing' : ''}`} role="alertdialog" aria-modal="true" aria-labelledby="sos-title">
      <div className="sos-head">
        <h1 id="sos-title">{t('sos.title')}</h1>
        <button className="sos-x" onClick={close} aria-label={t('sos.close')}>
          <Close />
        </button>
      </div>

      {!sent ? (
        <>
          <p className="sos-q">{t('sos.what')}</p>
          <a className="sos-main" href="tel:112">
            <Phone /> {t('sos.call')}
          </a>
          <button
            className="sos-second"
            disabled={busy}
            onClick={async () => {
              setBusy(true)
              raiseEmergency(ELDER_ID)
              await new Promise((r) => setTimeout(r, 600))
              setBusy(false)
              setSent(true)
            }}
          >
            {busy && <span className="spinner" aria-hidden="true" />}
            {busy ? t('sending') : t('sos.alert')}
          </button>
          <button className="sos-cancel" onClick={close}>
            {t('sos.cancel')}
          </button>
        </>
      ) : (
        <>
          <p className="sos-q">{t('sos.sent', { family: me.family.name || me.angel, angel: me.family.name ? me.angel : '' }).replace(', ,', ',').replace(',  e', ' e')}</p>
          <p className="sos-sub">{t('sos.stillCall')}</p>
          <a className="sos-main" href="tel:112">
            <Phone /> {t('sos.call')}
          </a>
          <button className="sos-cancel" onClick={close}>
            {t('sos.close')}
          </button>
        </>
      )}
    </div>
  )
}
