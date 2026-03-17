import type { TrackType } from '../../domain/types'

export interface TrackPosition {
  id: 'P1' | 'P2' | 'P3' | 'P4'
  label: string
  x: number
  y: number
}

const OPEN_POSITIONS: TrackPosition[] = [
  // Чуть сдвинуты под форму открытого трека
  { id: 'P1', label: 'P1', x: 22, y: 48 },
  { id: 'P2', label: 'P2', x: 58, y: 20 },
  { id: 'P3', label: 'P3', x: 28, y: 78 },
  { id: 'P4', label: 'P4', x: 90, y: 28 },
]

const CLOSED_POSITIONS: TrackPosition[] = [
  // Скоординированы под вторую картинку
  { id: 'P1', label: 'P1', x: 60, y: 28 },
  { id: 'P2', label: 'P2', x: 86, y: 30 },
  { id: 'P3', label: 'P3', x: 14, y: 68 },
  { id: 'P4', label: 'P4', x: 68, y: 82 },
]

export function getTrackPositions(trackType: TrackType): TrackPosition[] {
  return trackType === 'open' ? OPEN_POSITIONS : CLOSED_POSITIONS
}

