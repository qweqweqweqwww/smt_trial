import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useEvents } from '../../context/useEvents'
import { IncidentsTable } from '../../components/events/IncidentsTable'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { QRPrintPanel } from '../../components/events/QRPrintPanel'

export function LiveEventPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { events, updateIncidentStatus, completeEvent } = useEvents()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [qrOpen, setQrOpen] = useState(false)

  const event = useMemo(() => events.find((e) => e.id === id) ?? null, [events, id])

  if (!event) {
    return (
      <div className="page-main">
        <div className="card">
          <div className="card-title">Событие не найдено</div>
          <div className="card-subtitle">Возможно, оно было удалено из localStorage.</div>
        </div>
        <div className="page-footer">
          <Button variant="secondary" onClick={() => navigate('/judge/dashboard')}>
            На главную
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-main">
      <div className="card">
        <div className="stack-h" style={{ justifyContent: 'space-between' }}>
          <div>
            <div className="card-title">{event.title}</div>
            <div className="card-subtitle">
              {event.date} {event.time} · {event.city} ·{' '}
              {event.trackType === 'open' ? 'Открытый трек' : 'Закрытый трек'}
            </div>
          </div>
          <span className="badge badge--warning">Активно</span>
        </div>
      </div>

      <IncidentsTable
        incidents={event.incidents}
        onStatusChange={(incidentId, status) => {
          updateIncidentStatus(event.id, incidentId, status)
        }}
      />

      <div className="page-footer">
        <Button variant="secondary" onClick={() => setQrOpen(true)}>
          Распечатать QR
        </Button>
        <Button variant="danger" onClick={() => setConfirmOpen(true)}>
          Завершить событие
        </Button>
      </div>

      <Modal
        open={confirmOpen}
        title="Завершить событие?"
        onClose={() => setConfirmOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
              Отмена
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                completeEvent(event.id)
                setConfirmOpen(false)
                navigate(`/judge/events/${event.id}/completed`)
              }}
            >
              Да, завершить
            </Button>
          </>
        }
      >
        Вы уверены, что хотите завершить событие? После завершения оно станет
        доступно только для просмотра.
      </Modal>

      <Modal
        open={qrOpen}
        title="QR для маршалов"
        onClose={() => setQrOpen(false)}
        footer={
          <Button variant="ghost" onClick={() => setQrOpen(false)}>
            Закрыть
          </Button>
        }
      >
        <QRPrintPanel event={event} />
      </Modal>
    </div>
  )
}

