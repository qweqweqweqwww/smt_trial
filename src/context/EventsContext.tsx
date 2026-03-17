import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
  type SetStateAction,
} from 'react'
import type { Event, Incident, IncidentStatus } from '../domain/types'
import { loadEvents, saveEvents } from '../services/storage'
import { EventsContext, type EventsContextValue } from './EventsContextCore'

function EventsProviderInternal({ children }: { children: ReactNode }) {
  const [events, setEventsState] = useState<Event[]>(() => loadEvents())
  const [activeEventId, setActiveEventId] = useState<string | null>(() => {
    const currentEvents = loadEvents()
    const active = currentEvents.find((e) => e.status === 'Active')
    return active?.id ?? null
  })

  const setEvents = useCallback(
    (next: SetStateAction<Event[]>) => {
      setEventsState((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next
        saveEvents(resolved)
        return resolved
      })
    },
    [setEventsState],
  )

  const activeEvent = useMemo(
    () => events.find((e) => e.id === activeEventId) ?? null,
    [events, activeEventId],
  )

  const createEventDraft = useCallback(
    (event: Event) => {
      setEvents((prev) => {
        const existingIndex = prev.findIndex((e) => e.id === event.id)
        let next: Event[]
        if (existingIndex === -1) {
          next = [...prev, event]
        } else {
          next = prev.slice()
          next[existingIndex] = event
        }
        return next
      })
      setActiveEventId(event.id)
    },
    [setEvents],
  )

  const updateEvent = useCallback(
    (event: Event) => {
      setEvents((prev) => prev.map((e) => (e.id === event.id ? event : e)))
      if (event.status === 'Active') {
        setActiveEventId(event.id)
      }
    },
    [setEvents],
  )

  const updateIncidentStatus = useCallback(
    (eventId: string, incidentId: string, status: IncidentStatus) => {
      setEvents((prev) =>
        prev.map((event) => {
          if (event.id !== eventId) return event
          const incidents: Incident[] = event.incidents.map((incident) =>
            incident.id === incidentId ? { ...incident, status } : incident,
          )
          return { ...event, incidents }
        }),
      )
    },
    [setEvents],
  )

  const completeEvent = useCallback(
    (eventId: string) => {
      setEvents((prev) =>
        prev.map((event) =>
          event.id === eventId ? { ...event, status: 'Completed' } : event,
        ),
      )
      setActiveEventId((current) => (current === eventId ? null : current))
    },
    [setEvents],
  )

  const value: EventsContextValue = useMemo(
    () => ({
      events,
      activeEvent,
      setEvents,
      createEventDraft,
      updateEvent,
      updateIncidentStatus,
      completeEvent,
    }),
    [events, activeEvent, setEvents, createEventDraft, updateEvent, updateIncidentStatus, completeEvent],
  )

  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>
}

export function EventsProvider({ children }: { children: ReactNode }) {
  return <EventsProviderInternal>{children}</EventsProviderInternal>
}

