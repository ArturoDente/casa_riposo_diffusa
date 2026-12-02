import { useState } from 'react'
import { speak, stopSpeaking, canSpeak } from '../lib/speech'
import { useT } from '../lib/i18n'
import { Speaker } from '../lib/icons'

// Page title + "Read aloud" button.
export function ScreenHeader({ title, speakText }) {
  const t = useT()
  const [on, setOn] = useState(false)
  const toggle = () => {
    if (on) {
      stopSpeaking()
      setOn(false)
      return
    }
    speak(speakText, t.locale, t.voice)
    setOn(true)
    setTimeout(() => setOn(false), Math.min(20000, speakText.length * 80))
  }
  return (
    <div className="screen-head">
      <h1>{title}</h1>
      {canSpeak() && (
        <button className="read-btn" onClick={toggle} aria-pressed={on}>
          <Speaker />
          <span>{on ? t('stop') : t('read')}</span>
        </button>
      )}
    </div>
  )
}

export function familyLabel(t, family) {
  return `${family.name} (${t('rel.' + family.rel)})`
}
