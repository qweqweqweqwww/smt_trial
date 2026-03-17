import { useNavigate } from 'react-router-dom'
import type { Event } from '../../domain/types'
import styles from '../../styles/components/EventCard.module.css'

interface Props {
  event: Event
}

export function EventCard({ event }: Props) {
  const navigate = useNavigate()
  const target =
    event.status === 'Active'
      ? `/judge/events/${event.id}/live`
      : `/judge/events/${event.id}/completed`

  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => navigate(target)}
    >
      <div className={styles.header}>
        <div className={styles.title}>{event.title}</div>
        <span
          className={`${styles.status} ${
            event.status === 'Active' ? styles.statusActive : styles.statusDone
          }`}
        >
          {event.status === 'Active' ? 'Активно' : 'Завершено'}
        </span>
      </div>
      <div className={styles.meta}>
        <span>{event.date}</span>
        <span>·</span>
        <span>{event.time}</span>
        <span>·</span>
        <span>{event.city}</span>
      </div>
      <div className={styles.track}>
        Трасса:{' '}
        {event.trackType === 'open' ? 'Открытый трек' : 'Закрытый трек'}
      </div>
    </button>
  )
}

