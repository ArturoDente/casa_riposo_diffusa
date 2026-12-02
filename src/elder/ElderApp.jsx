import { useState } from 'react'
import { useStore, ELDER_ID } from '../lib/store'
import { useT } from '../lib/i18n'
import { Sun, Bell, People, Gear, Shield } from '../lib/icons'
import Almanacco from './Almanacco'
import Campanello from './Campanello'
import Attivita from './Attivita'
import Impostazioni from './Impostazioni'
import ScamSheet from './ScamSheet'
import AlmanacViewer from './AlmanacViewer'
import { SosButton, SosSheet } from './Sos'

const TABS = [
  { id: 'almanacco', key: 'nav.almanac', Icon: Sun, C: Almanacco },
  { id: 'campanello', key: 'nav.bell', Icon: Bell, C: Campanello },
  { id: 'attivita', key: 'nav.activities', Icon: People, C: Attivita },
  { id: 'impostazioni', key: 'nav.settings', Icon: Gear, C: Impostazioni },
]

function greetingKey() {
  const h = new Date().getHours()
  if (h < 13) return 'greet.morning'
  if (h < 18) return 'greet.afternoon'
  return 'greet.evening'
}

export default function ElderApp() {
  const s = useStore()
  const t = useT()
  const me = s.guests.find((g) => g.id === ELDER_ID)
  const [tab, setTab] = useState('almanacco')
  const [scamOpen, setScamOpen] = useState(false)
  const [sosOpen, setSosOpen] = useState(false)
  const [almanacOpen, setAlmanacOpen] = useState(false)
  const Current = TABS.find((x) => x.id === tab).C

  return (
    <div className="elder-stage">
      <div className={`elder ${s.settings.contrast ? 'hc' : ''}`} data-size={s.settings.textSize} lang={t.lang}>
        <header className="elder-top">
          <p className="hello">
            {t(greetingKey())}, <strong>{me.name.split(' ')[0]}</strong>
          </p>
          <button className="scam-btn" onClick={() => setScamOpen(true)}>
            <Shield /> {t('scam.button')}
          </button>
        </header>

        <main className="elder-main">
          <Current go={setTab} openAlmanac={() => setAlmanacOpen(true)} />
          <p className="safety">{t('safety')}</p>
        </main>

        <SosButton onOpen={() => setSosOpen(true)} />

        <nav className="elder-nav" aria-label="Menu">
          {TABS.map(({ id, key, Icon }) => (
            <button
              key={id}
              className={`nav-btn ${tab === id ? 'is-on' : ''}`}
              aria-current={tab === id ? 'page' : undefined}
              onClick={() => setTab(id)}
            >
              <Icon />
              <span>{t(key)}</span>
            </button>
          ))}
        </nav>

        {scamOpen && <ScamSheet onClose={() => setScamOpen(false)} />}
        {almanacOpen && <AlmanacViewer onClose={() => setAlmanacOpen(false)} />}
        {sosOpen && <SosSheet onClose={() => setSosOpen(false)} />}
      </div>
    </div>
  )
}
