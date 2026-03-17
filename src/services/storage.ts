import type { Event } from '../domain/types'
import { createMockEvents } from '../domain/mocks'

const EVENTS_KEY = 'race-events'

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export function loadEvents(): Event[] {
  if (typeof window === 'undefined') {
    return []
  }

  const stored = safeParse<Event[]>(window.localStorage.getItem(EVENTS_KEY))
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    const mocks = createMockEvents()
    window.localStorage.setItem(EVENTS_KEY, JSON.stringify(mocks))
    return mocks
  }

  return stored
}

export function saveEvents(events: Event[]): void {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(EVENTS_KEY, JSON.stringify(events))
}

