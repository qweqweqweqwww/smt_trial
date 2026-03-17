import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../components/ui/Button'
import { Modal } from '../../../components/ui/Modal'
import { QRPrintPanel } from '../../../components/events/QRPrintPanel'
import { useEvents } from '../../../context/useEvents'
import type { Assignment } from '../../../domain/types'
import { useNewEventDraftContext } from './useNewEventDraftContext'

function positionOrder(a: Assignment['positionId']): number {
  return a === 'P1' ? 1 : a === 'P2' ? 2 : a === 'P3' ? 3 : 4
}

export function StepReview() {
  const navigate = useNavigate()
  const { events, setEvents } = useEvents()
  const { draft, resetDraft } = useNewEventDraftContext()
  const [qrOpen, setQrOpen] = useState(false)

  const assignmentsView = useMemo(() => {
    return [...draft.assignments]
      .sort((a, b) => positionOrder(a.positionId) - positionOrder(b.positionId))
      .map((a) => {
        const marshal = draft.marshals.find((m) => m.id === a.marshalId)
        return {
          positionId: a.positionId,
          positionName: a.positionName,
          marshalName: marshal ? `${marshal.firstName} ${marshal.lastName}` : '—',
        }
      })
  }, [draft.assignments, draft.marshals])

  const createEvent = () => {
    const next = [...events, draft]
    setEvents(next)
    resetDraft()
    navigate(`/judge/events/${draft.id}/live`)
  }

  return (
    <>
      <div className="grid-two">
        <div className="card stack-v">
          <div>
            <div className="card-title">Сводка события</div>
            <div className="card-subtitle">Проверьте данные перед стартом.</div>
          </div>

          <div className="stack-v">
            <div className="stack-h" style={{ justifyContent: 'space-between' }}>
              <div className="field-label">Название</div>
              <div>{draft.title || '—'}</div>
            </div>
            <div className="stack-h" style={{ justifyContent: 'space-between' }}>
              <div className="field-label">Дата и время</div>
              <div>
                {draft.date || '—'} {draft.time || ''}
              </div>
            </div>
            <div className="stack-h" style={{ justifyContent: 'space-between' }}>
              <div className="field-label">Город</div>
              <div>{draft.city}</div>
            </div>
            <div className="stack-h" style={{ justifyContent: 'space-between' }}>
              <div className="field-label">Трасса</div>
              <div>{draft.trackType === 'open' ? 'Открытый трек' : 'Закрытый трек'}</div>
            </div>
          </div>

          <div className="stack-h" style={{ justifyContent: 'flex-end', marginTop: 6 }}>
            <Button variant="secondary" onClick={() => setQrOpen(true)}>
              Распечатать QR для авторизации
            </Button>
          </div>
        </div>

        <div className="card stack-v">
          <div>
            <div className="card-title">Назначения</div>
            <div className="card-subtitle">Маршалы по позициям P1–P4.</div>
          </div>

          <table className="table">
            <thead>
              <tr>
                <th>Позиция</th>
                <th>Маршал</th>
              </tr>
            </thead>
            <tbody>
              {assignmentsView.map((row) => (
                <tr key={row.positionId}>
                  <td>{row.positionId}</td>
                  <td>{row.marshalName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="page-footer">
        <Button variant="secondary" onClick={() => navigate('/judge/events/new/assign')}>
          Назад
        </Button>
        <Button variant="primary" onClick={createEvent}>
          Далее
        </Button>
      </div>

      <Modal
        open={qrOpen}
        title="Печать QR"
        onClose={() => setQrOpen(false)}
        footer={
          <Button variant="ghost" onClick={() => setQrOpen(false)}>
            Закрыть
          </Button>
        }
      >
        <QRPrintPanel event={draft} />
      </Modal>
    </>
  )
}

