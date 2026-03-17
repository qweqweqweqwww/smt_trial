import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Input } from '../../../components/ui/Input'
import { Select } from '../../../components/ui/Select'
import { Button } from '../../../components/ui/Button'
import { MarshalsTable } from '../../../components/events/MarshalsTable'
import { useNewEventDraftContext } from './useNewEventDraftContext'

export function StepGeneralInfo() {
  const navigate = useNavigate()
  const { draft, patchDraft, addMarshal, removeMarshal, setTrackType, readyForStep2 } =
    useNewEventDraftContext()

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  const canAddMarshal = useMemo(
    () => firstName.trim().length > 0 && lastName.trim().length > 0,
    [firstName, lastName],
  )

  return (
    <>
      <div className="grid-two">
        <div className="card stack-v">
          <div>
            <div className="card-title">Общая информация</div>
            <div className="card-subtitle">
              Данные сохраняются локально (без сервера).
            </div>
          </div>

          <div className="grid-two" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <Input
              label="Дата"
              type="date"
              value={draft.date}
              onChange={(e) => patchDraft({ date: e.target.value })}
            />
            <Input
              label="Время"
              type="time"
              value={draft.time}
              onChange={(e) => patchDraft({ time: e.target.value })}
            />
          </div>

          <Input
            label="Название события"
            placeholder="Например: Кубок города — дневная сессия"
            value={draft.title}
            onChange={(e) => patchDraft({ title: e.target.value })}
          />

          <Select
            label="Город"
            value={draft.city}
            onChange={(e) => patchDraft({ city: e.target.value })}
            options={[{ value: 'Екатеринбург', label: 'Екатеринбург' }]}
          />

          <Select
            label="Трасса"
            value={draft.trackType}
            onChange={(e) => setTrackType(e.target.value as 'open' | 'closed')}
            options={[
              { value: 'open', label: 'Открытый трек' },
              { value: 'closed', label: 'Закрытый трек' },
            ]}
          />
        </div>

        <div className="card stack-v">
          <div>
            <div className="card-title">Добавить маршала</div>
            <div className="card-subtitle">Имя и фамилия.</div>
          </div>

          <div className="grid-two" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <Input
              label="Имя"
              placeholder="Иван"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <Input
              label="Фамилия"
              placeholder="Смирнов"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <Button
            variant="secondary"
            disabled={!canAddMarshal}
            onClick={() => {
              addMarshal(firstName.trim(), lastName.trim())
              setFirstName('')
              setLastName('')
            }}
          >
            Добавить
          </Button>

          <div className="field-hint">
            Для перехода дальше нужен минимум один маршал.
          </div>
        </div>
      </div>

      <MarshalsTable marshals={draft.marshals} onRemove={removeMarshal} />

      <div className="page-footer">
        <Button
          variant="primary"
          disabled={!readyForStep2}
          onClick={() => navigate('/judge/events/new/assign')}
        >
          Далее
        </Button>
      </div>
    </>
  )
}

