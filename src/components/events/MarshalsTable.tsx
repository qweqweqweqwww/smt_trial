import type { Marshal } from '../../domain/types'
import { Button } from '../ui/Button'

export function MarshalsTable({
  marshals,
  onRemove,
}: {
  marshals: Marshal[]
  onRemove: (id: string) => void
}) {
  if (marshals.length === 0) {
    return (
      <div className="card">
        <div className="card-title">Маршалы</div>
        <div className="card-subtitle">Добавьте хотя бы одного маршала.</div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="card-title">Маршалы на гонке</div>
      <table className="table" style={{ marginTop: 10 }}>
        <thead>
          <tr>
            <th>Имя</th>
            <th>Фамилия</th>
            <th style={{ width: 1 }}></th>
          </tr>
        </thead>
        <tbody>
          {marshals.map((m) => (
            <tr key={m.id}>
              <td>{m.firstName}</td>
              <td>{m.lastName}</td>
              <td>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemove(m.id)}
                >
                  Удалить
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

