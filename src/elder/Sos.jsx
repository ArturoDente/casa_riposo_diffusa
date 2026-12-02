import { useState } from 'react'
import { useStore, raiseEmergency, ELDER_ID } from '../lib/store'
import { useT } from '../lib/i18n'
import { Phone, Close } from '../lib/icons'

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
  const [sent, setSent] = useState(false)

  return (
    <div className="sos-screen" role="alertdialog" aria-modal="true" aria-labelledby="sos-title">
      <div className="sos-head">
        <h1 id="sos-title">{t('sos.title')}</h1>
        <button className="sos-x" onClick={onClose} aria-label={t('sos.close')}>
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
            onClick={() => {
              raiseEmergency(ELDER_ID)
              setSent(true)
            }}
          >
            {t('sos.alert')}
          </button>
          <button className="sos-cancel" onClick={onClose}>
            {t('sos.cancel')}
          </button>
        </>
      ) : (
        <>
          <p className="sos-q">{t('sos.sent', { family: me.family.name, angel: me.angel })}</p>
          <p className="sos-sub">{t('sos.stillCall')}</p>
          <a className="sos-main" href="tel:112">
            <Phone /> {t('sos.call')}
          </a>
          <button className="sos-cancel" onClick={onClose}>
            {t('sos.close')}
          </button>
        </>
      )}
    </div>
  )
}
