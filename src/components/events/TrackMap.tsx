import type { TrackType } from '../../domain/types'
import styles from '../../styles/components/TrackMap.module.css'
import openTrackImage from '../../assets/open-track.png'
import closedTrackImage from '../../assets/closed-track.png'

export function TrackMap({
  trackType,
  children,
}: {
  trackType: TrackType
  children: React.ReactNode
}) {
  const title = trackType === 'open' ? 'Открытый трек' : 'Закрытый трек'
  const schemeClass = trackType === 'open' ? styles.open : styles.closed
  const imageSrc = trackType === 'open' ? openTrackImage : closedTrackImage

  return (
    <div className={`${styles.map} ${schemeClass}`}>
      <div className={styles.mapTitle}>{title}</div>
      <div className={styles.scheme} />
      <img src={imageSrc} alt="" className={styles.mapImage} />
      {children}
    </div>
  )
}

