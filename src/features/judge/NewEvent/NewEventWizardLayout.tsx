import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Stepper } from '../../../components/navigation/Stepper'
import { Button } from '../../../components/ui/Button'
import { useNewEventDraft } from './useNewEventDraft'
import { NewEventDraftProvider } from './NewEventDraftContext'

export function NewEventWizardLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const draftState = useNewEventDraft()

  const stepIndex = location.pathname.endsWith('/assign')
    ? 1
    : location.pathname.endsWith('/review')
      ? 2
      : 0

  return (
    <div className="page-main">
      <div>
        <div className="stack-h" style={{ justifyContent: 'space-between' }}>
          <div>
            <div className="page-title">Создание события</div>
            <div className="page-subtitle">
              Заполните данные и назначьте маршалов на позиции.
            </div>
          </div>
          <Button variant="ghost" onClick={() => navigate('/judge/dashboard')}>
            Отмена
          </Button>
        </div>
      </div>

      <Stepper
        steps={[
          { id: 'general', title: 'Общая информация', isActive: stepIndex === 0, isDone: stepIndex > 0 },
          { id: 'assign', title: 'Позиции маршалов', isActive: stepIndex === 1, isDone: stepIndex > 1 },
          { id: 'review', title: 'Обзор и QR', isActive: stepIndex === 2 },
        ]}
      />

      <NewEventDraftProvider value={draftState}>
        <Outlet />
      </NewEventDraftProvider>
    </div>
  )
}

