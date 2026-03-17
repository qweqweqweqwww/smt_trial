import { useContext } from 'react'
import { NewEventDraftContext } from './NewEventDraftContext'
import type { NewEventDraftState } from './newEventDraftTypes'

export function useNewEventDraftContext(): NewEventDraftState {
  const ctx = useContext(NewEventDraftContext)
  if (!ctx) {
    throw new Error(
      'useNewEventDraftContext must be used within NewEventDraftProvider',
    )
  }
  return ctx
}

