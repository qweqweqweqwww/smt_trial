import type { Incident, IncidentStatus } from '../../domain/types'
import { Select } from '../ui/Select'
import { AudioButton } from '../audio/AudioButton'

const STATUS_OPTIONS: Array<{ value: IncidentStatus; label: string }> = [
  { value: 'New', label: 'Новое' },
  { value: 'InProgress', label: 'В работе' },
  { value: 'Confirmed', label: 'Подтверждено' },
  { value: 'Rejected', label: 'Отклонено' },
]

export function IncidentsTable({
  incidents,
  onStatusChange,
}: {
  incidents: Incident[]
  onStatusChange: (incidentId: string, status: IncidentStatus) => void
}) {
  return (
    <div className="card">
      <div className="card-title">Поступающие нарушения</div>
      <div className="card-subtitle">Данные моковые и живут локально.</div>

      <table className="table" style={{ marginTop: 10 }}>
        <thead>
          <tr>
            <th style={{ width: 1 }}>id</th>
            <th>время</th>
            <th>нарушение</th>
            <th style={{ width: 170 }}>статус</th>
            <th style={{ width: 240 }}>аудио</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((i) => (
            <tr key={i.id}>
              <td style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                {i.id.slice(-6)}
              </td>
              <td>{i.time}</td>
              <td>{i.violation}</td>
              <td>
                <Select
                  value={i.status}
                  onChange={(e) =>
                    onStatusChange(i.id, e.target.value as IncidentStatus)
                  }
                  options={STATUS_OPTIONS}
                />
              </td>
              <td>
                <AudioButton label="сообщение" />
              </td>
            </tr>
          ))}
          {incidents.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ color: 'var(--color-text-muted)' }}>
                Пока нет сообщений.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  )
}

