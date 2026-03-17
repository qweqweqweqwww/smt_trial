import type { Assignment, Event, Incident, Marshal, TrackType } from '../../../domain/types'

export interface NewEventDraftState {
  draft: Event
  setDraft: (next: Event) => void
  patchDraft: (patch: Partial<Event>) => void
  resetDraft: () => void
  addMarshal: (firstName: string, lastName: string) => void
  removeMarshal: (id: string) => void
  setTrackType: (trackType: TrackType) => void
  setAssignments: (assignments: Assignment[]) => void
  setIncidents: (incidents: Incident[]) => void
  setMarshals: (marshals: Marshal[]) => void
  readyForStep2: boolean
  readyForStep3: boolean
}

