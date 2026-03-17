import { createContext, type SetStateAction } from 'react'
import type { Event, IncidentStatus } from '../domain/types'

export interface EventsContextValue {
  events: Event[]
  activeEvent: Event | null
  setEvents: (events: SetStateAction<Event[]>) => void
  createEventDraft: (event: Event) => void
  updateEvent: (event: Event) => void
  updateIncidentStatus: (
    eventId: string,
    incidentId: string,
    status: IncidentStatus,
  ) => void
  completeEvent: (eventId: string) => void
}

export const EventsContext = createContext<EventsContextValue | undefined>(
  undefined,
)

