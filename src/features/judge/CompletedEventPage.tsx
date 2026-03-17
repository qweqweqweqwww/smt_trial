import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { useEvents } from '../../context/useEvents'

export function CompletedEventPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { events } = useEvents()

  const event = useMemo(() => events.find((e) => e.id === id) ?? null, [events, id])

  return (
    <div className="page-main" style={{ maxWidth: 720, margin: '0 auto' }}>
      <div className="card">
        <div className="stack-v">
          <div>
            <div className="page-title">Событие завершено</div>
            <div className="page-subtitle">
              {event ? `${event.title} · ${event.date} ${event.time}` : '—'}
            </div>
          </div>

          {event ? (
            <div className="stack-v">
              <div className="stack-h" style={{ justifyContent: 'space-between' }}>
                <div className="field-label">Город</div>
                <div>{event.city}</div>
              </div>
              <div className="stack-h" style={{ justifyContent: 'space-between' }}>
                <div className="field-label">Трасса</div>
                <div>{event.trackType === 'open' ? 'Открытый трек' : 'Закрытый трек'}</div>
              </div>
              <div className="stack-h" style={{ justifyContent: 'space-between' }}>
                <div className="field-label">Инцидентов</div>
                <div>{event.incidents.length}</div>
              </div>
            </div>
          ) : (
            <div className="card-subtitle">
              Событие не найдено в localStorage.
            </div>
          )}
        </div>
      </div>

      <div className="page-footer">
        <Button variant="primary" onClick={() => navigate('/judge/dashboard')}>
          Вернуться на главный экран
        </Button>
      </div>
    </div>
  )
}

