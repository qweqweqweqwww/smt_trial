import { createContext } from 'react'
import type { NewEventDraftState } from './newEventDraftTypes'

const NewEventDraftContext = createContext<NewEventDraftState | undefined>(
  undefined,
)

export function NewEventDraftProvider({
  value,
  children,
}: {
  value: NewEventDraftState
  children: React.ReactNode
}) {
  return (
    <NewEventDraftContext.Provider value={value}>
      {children}
    </NewEventDraftContext.Provider>
  )
}

export { NewEventDraftContext }

