import { useNavigate } from 'react-router-dom'
import { useEvents } from '../../context/useEvents'
import { Button } from '../../components/ui/Button'
import { EventCard } from '../../components/events/EventCard'

export function DashboardPage() {
  const { events } = useEvents()
  const navigate = useNavigate()

  const sorted = [...events].sort((a, b) =>
    a.status === 'Active' && b.status !== 'Active'
      ? -1
      : a.status !== 'Active' && b.status === 'Active'
        ? 1
        : a.date.localeCompare(b.date) * -1,
  )

  return (
    <div className="page-main">
      <div className="stack-h stack-h--end" style={{ marginBottom: 16 }}>
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate('/judge/events/new')}
        >
          Создать новое событие
        </Button>
      </div>

      <div className="stack-v">
        {sorted.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  )
}

