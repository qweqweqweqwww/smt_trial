export type TrackType = 'open' | 'closed'

export type EventStatus = 'Active' | 'Completed'

export type IncidentStatus = 'New' | 'InProgress' | 'Confirmed' | 'Rejected'

export interface Marshal {
  id: string
  firstName: string
  lastName: string
}

export interface Assignment {
  positionId: 'P1' | 'P2' | 'P3' | 'P4'
  positionName: string
  marshalId: string
}

export interface Incident {
  id: string
  time: string
  violation: string
  status: IncidentStatus
  audioLabel: string
}

export interface Event {
  id: string
  title: string
  date: string
  time: string
  city: string
  trackType: TrackType
  marshals: Marshal[]
  assignments: Assignment[]
  incidents: Incident[]
  status: EventStatus
}

