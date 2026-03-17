import { useCallback, useMemo, useState } from 'react'
import type { Assignment, Event, Incident, Marshal, TrackType } from '../../../domain/types'
import { generateId } from '../../../services/id'

const DRAFT_KEY = 'race-new-event-draft'

function defaultDraft(): Event {
  return {
    id: generateId('event'),
    title: '',
    date: '',
    time: '',
    city: 'Екатеринбург',
    trackType: 'open',
    marshals: [],
    assignments: [],
    incidents: [],
    status: 'Active',
  }
}

function safeParse(raw: string | null): Event | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as Event
  } catch {
    return null
  }
}

export function useNewEventDraft() {
  const [draft, setDraftState] = useState<Event>(() => {
    const stored = typeof window !== 'undefined' ? window.sessionStorage.getItem(DRAFT_KEY) : null
    return safeParse(stored) ?? defaultDraft()
  })

  const setDraft = useCallback((next: Event) => {
    setDraftState(next)
    window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(next))
  }, [])

  const patchDraft = useCallback(
    (patch: Partial<Event>) => {
      setDraft({ ...draft, ...patch })
    },
    [draft, setDraft],
  )

  const resetDraft = useCallback(() => {
    const next = defaultDraft()
    setDraft(next)
  }, [setDraft])

  const addMarshal = useCallback(
    (firstName: string, lastName: string) => {
      const marshal: Marshal = { id: generateId('marshal'), firstName, lastName }
      setDraft({ ...draft, marshals: [...draft.marshals, marshal] })
    },
    [draft, setDraft],
  )

  const removeMarshal = useCallback(
    (id: string) => {
      const marshals = draft.marshals.filter((m) => m.id !== id)
      const assignments = draft.assignments.filter((a) => a.marshalId !== id)
      setDraft({ ...draft, marshals, assignments })
    },
    [draft, setDraft],
  )

  const setTrackType = useCallback(
    (trackType: TrackType) => {
      setDraft({ ...draft, trackType, assignments: [] })
    },
    [draft, setDraft],
  )

  const setMarshals = useCallback(
    (marshals: Marshal[]) => {
      setDraft({ ...draft, marshals })
    },
    [draft, setDraft],
  )

  const setAssignments = useCallback(
    (assignments: Assignment[]) => {
      setDraft({ ...draft, assignments })
    },
    [draft, setDraft],
  )

  const setIncidents = useCallback(
    (incidents: Incident[]) => {
      setDraft({ ...draft, incidents })
    },
    [draft, setDraft],
  )

  const readyForStep2 = useMemo(() => {
    return (
      draft.title.trim().length > 0 &&
      draft.date.trim().length > 0 &&
      draft.time.trim().length > 0 &&
      draft.city.trim().length > 0 &&
      draft.marshals.length > 0
    )
  }, [draft])

  const readyForStep3 = useMemo(() => {
    return draft.assignments.length === 4
  }, [draft.assignments.length])

  return {
    draft,
    setDraft,
    patchDraft,
    resetDraft,
    addMarshal,
    removeMarshal,
    setTrackType,
    setMarshals,
    setAssignments,
    setIncidents,
    readyForStep2,
    readyForStep3,
  }
}

