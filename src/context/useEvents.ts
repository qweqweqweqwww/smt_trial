import { useContext } from 'react'
import { EventsContext, type EventsContextValue } from './EventsContextCore'

export function useEvents(): EventsContextValue {
  const ctx = useContext(EventsContext)
  if (!ctx) {
    throw new Error('useEvents must be used within EventsProvider')
  }
  return ctx
}

