import styles from '../../styles/components/TrackMap.module.css'

export function AssignmentMarker({
  label,
  x,
  y,
  text,
  onClick,
}: {
  label: string
  x: number
  y: number
  text: string | null
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className={styles.marker}
      style={{ left: `${x}%`, top: `${y}%` }}
      onClick={onClick}
      aria-label={`Назначить маршала на ${label}`}
    >
      <span className={styles.markerBubble}>{text ?? '+'}</span>
      <span className={styles.markerLabel}>{label}</span>
    </button>
  )
}

