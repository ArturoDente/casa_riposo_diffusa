import { useEffect, useState } from 'react'
import ElderApp from './elder/ElderApp'
import Coordinator from './coordinator/Coordinator'
import { useT } from './lib/i18n'

// Hash routing works on GitHub Pages without server config.
// #anziano      -> elder app (open on a phone or a narrow window)
// #coordinatore -> coordinator dashboard
function useHash() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  const t = useT()
  if (/^#\/?anziano/.test(hash)) return <ElderApp />
  if (/^#\/?coordinatore/.test(hash)) return <Coordinator />

  return (
    <main className="landing" lang={t.lang}>
      <h1>{t('land.title')}</h1>
      <p className="lead">{t('land.lead')}</p>
      <div className="landing-links">
        <a className="btn btn-ink btn-tall" href="#anziano">{t('land.elder')}</a>
        <a className="btn btn-line btn-tall" href="#coordinatore">{t('land.coord')}</a>
      </div>
      <p className="muted small">{t('land.note')}</p>
    </main>
  )
}
