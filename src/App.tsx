import { Route, Routes, Navigate } from 'react-router-dom'
import { JudgeLayout } from './features/judge/JudgeLayout'
import { LoginPage } from './features/judge/LoginPage'
import { DashboardPage } from './features/judge/DashboardPage'
import { NewEventWizardLayout } from './features/judge/NewEvent/NewEventWizardLayout'
import { StepGeneralInfo } from './features/judge/NewEvent/StepGeneralInfo'
import { StepAssignments } from './features/judge/NewEvent/StepAssignments'
import { StepReview } from './features/judge/NewEvent/StepReview'
import { LiveEventPage } from './features/judge/LiveEventPage'
import { CompletedEventPage } from './features/judge/CompletedEventPage'
import { MarshalLayout } from './features/marshal/MarshalLayout'
import { MarshalEntry } from './features/marshal/MarshalEntry'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/judge/login" replace />} />

      <Route path="/judge" element={<JudgeLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="dashboard" element={<DashboardPage />} />

        <Route path="events/new" element={<NewEventWizardLayout />}>
          <Route index element={<StepGeneralInfo />} />
          <Route path="assign" element={<StepAssignments />} />
          <Route path="review" element={<StepReview />} />
        </Route>

        <Route path="events/:id/live" element={<LiveEventPage />} />
        <Route path="events/:id/completed" element={<CompletedEventPage />} />
      </Route>

      <Route path="/marshal" element={<MarshalLayout />}>
        <Route path=":token" element={<MarshalEntry />} />
      </Route>

      <Route path="*" element={<Navigate to="/judge/login" replace />} />
    </Routes>
  )
}

export default App
