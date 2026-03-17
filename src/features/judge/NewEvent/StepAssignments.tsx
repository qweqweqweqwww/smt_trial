import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../components/ui/Button'
import { Select } from '../../../components/ui/Select'
import { AssignmentMarker } from '../../../components/events/AssignmentMarker'
import { TrackMap } from '../../../components/events/TrackMap'
import { getTrackPositions } from '../../../components/events/trackPositions'
import type { Assignment } from '../../../domain/types'
import { useNewEventDraftContext } from './useNewEventDraftContext'

export function StepAssignments() {
  const navigate = useNavigate()
  const { draft, setAssignments, readyForStep3 } = useNewEventDraftContext()
  const [activePositionId, setActivePositionId] = useState<
    Assignment['positionId'] | null
  >(null)

  const positions = useMemo(() => getTrackPositions(draft.trackType), [draft.trackType])

  const assignedMarshalIds = useMemo(
    () => new Set(draft.assignments.map((a) => a.marshalId)),
    [draft.assignments],
  )

  const optionsForPosition = (positionId: Assignment['positionId']) => {
    const current = draft.assignments.find((a) => a.positionId === positionId)
    return [
      { value: '', label: '— Не выбрано —' },
      ...draft.marshals
        .filter((m) => {
          if (!current) return !assignedMarshalIds.has(m.id)
          if (current.marshalId === m.id) return true
          return !assignedMarshalIds.has(m.id)
        })
        .map((m) => ({ value: m.id, label: `${m.firstName} ${m.lastName}` })),
    ]
  }

  const updateAssignment = (positionId: Assignment['positionId'], marshalId: string) => {
    const positionName = `Позиция ${positionId}`
    const next = draft.assignments.filter((a) => a.positionId !== positionId)
    if (marshalId) {
      next.push({ positionId, positionName, marshalId })
    }
    // keep stable order
    const order: Assignment['positionId'][] = ['P1', 'P2', 'P3', 'P4']
    next.sort((a, b) => order.indexOf(a.positionId) - order.indexOf(b.positionId))
    setAssignments(next)
  }

  const markerText = (positionId: Assignment['positionId']) => {
    const assignment = draft.assignments.find((a) => a.positionId === positionId)
    if (!assignment) return null
    const marshal = draft.marshals.find((m) => m.id === assignment.marshalId)
    if (!marshal) return null
    return marshal.firstName
  }

  return (
    <>
      <div className="grid-two">
        <div className="card stack-v">
          <div>
            <div className="card-title">Схема трассы</div>
            <div className="card-subtitle">
              Кликните по «+» и назначьте маршала на каждую позицию.
            </div>
          </div>

          <TrackMap trackType={draft.trackType}>
            {positions.map((p) => (
              <AssignmentMarker
                key={p.id}
                label={p.label}
                x={p.x}
                y={p.y}
                text={markerText(p.id)}
                onClick={() => setActivePositionId(p.id)}
              />
            ))}
          </TrackMap>
        </div>

        <div className="card stack-v">
          <div>
            <div className="card-title">Назначение</div>
            <div className="card-subtitle">
              Маршал не может быть назначен в несколько позиций одновременно.
            </div>
          </div>

          <Select
            label="Позиция"
            value={activePositionId ?? ''}
            onChange={(e) =>
              setActivePositionId(
                (e.target.value || null) as Assignment['positionId'] | null,
              )
            }
            options={[
              { value: '', label: '— Выберите позицию —' },
              { value: 'P1', label: 'P1' },
              { value: 'P2', label: 'P2' },
              { value: 'P3', label: 'P3' },
              { value: 'P4', label: 'P4' },
            ]}
          />

          {activePositionId ? (
            <Select
              label={`Маршал для ${activePositionId}`}
              value={
                draft.assignments.find((a) => a.positionId === activePositionId)
                  ?.marshalId ?? ''
              }
              onChange={(e) => updateAssignment(activePositionId, e.target.value)}
              options={optionsForPosition(activePositionId)}
            />
          ) : (
            <div className="field-hint">Выберите позицию, чтобы назначить маршала.</div>
          )}

          <div className="stack-v" style={{ marginTop: 6 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>
              Заполнено: {draft.assignments.length}/4
            </div>
            <div className="field-hint">
              Чтобы перейти дальше, заполните все 4 позиции.
            </div>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <Button variant="secondary" onClick={() => navigate('/judge/events/new')}>
          Назад
        </Button>
        <Button
          variant="primary"
          disabled={!readyForStep3}
          onClick={() => navigate('/judge/events/new/review')}
        >
          Далее
        </Button>
      </div>
    </>
  )
}

