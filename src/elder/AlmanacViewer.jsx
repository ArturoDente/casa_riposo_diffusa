import { useT } from '../lib/i18n'
import { ALMANAC_URL } from '../lib/almanac'

// Shows the team's own WordPress almanac, with its original design,
// full screen inside the app.
export default function AlmanacViewer({ onClose }) {
  const t = useT()
  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label={t('alm.viewerTitle')}>
      <div className="viewer-top">
        <button className="btn btn-ink viewer-back" onClick={onClose}>
          ← {t('alm.back')}
        </button>
        <p className="viewer-title">{t('alm.viewerTitle')}</p>
        <a className="viewer-link" href={ALMANAC_URL} target="_blank" rel="noreferrer">
          {t('alm.newTab')}
        </a>
      </div>
      <iframe className="viewer-frame" src={ALMANAC_URL} title={t('alm.viewerTitle')} />
    </div>
  )
}
