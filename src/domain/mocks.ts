import type { Assignment, Event, Incident, Marshal } from './types'
import { generateId } from '../services/id'

const CITY = 'Екатеринбург'

function createMarshal(firstName: string, lastName: string): Marshal {
  return {
    id: generateId('marshal'),
    firstName,
    lastName,
  }
}

function createIncident(overrides: Partial<Incident>): Incident {
  return {
    id: generateId('incident'),
    time: '12:34:56',
    violation: 'Срез траектории в повороте',
    status: 'New',
    audioLabel: 'Голосовое сообщение маршала',
    ...overrides,
  }
}

function createAssignments(marshals: Marshal[]): Assignment[] {
  const basePositions: Array<Assignment['positionId']> = ['P1', 'P2', 'P3', 'P4']
  return basePositions.map((positionId, index) => {
    const marshal = marshals[index % marshals.length]
    return {
      positionId,
      positionName: `Позиция ${positionId}`,
      marshalId: marshal.id,
    }
  })
}

export function createMockEvents(): Event[] {
  const marshalsA = [
    createMarshal('Иван', 'Смирнов'),
    createMarshal('Анна', 'Кузнецова'),
    createMarshal('Дмитрий', 'Орлов'),
    createMarshal('Мария', 'Павлова'),
  ]

  const marshalsB = [
    createMarshal('Сергей', 'Иванов'),
    createMarshal('Ольга', 'Соколова'),
    createMarshal('Павел', 'Волков'),
    createMarshal('Екатерина', 'Миронова'),
  ]

  const activeEvent: Event = {
    id: generateId('event'),
    title: 'Кубок города — дневная сессия',
    date: '2026-06-15',
    time: '12:00',
    city: CITY,
    trackType: 'open',
    marshals: marshalsA,
    assignments: createAssignments(marshalsA),
    incidents: [
      createIncident({
        time: '12:05:11',
        violation: 'Подозрение на ложный старт',
      }),
      createIncident({
        time: '12:18:42',
        violation: 'Выезд четырьмя колёсами за пределы трассы',
        status: 'InProgress',
      }),
      createIncident({
        time: '12:27:09',
        violation: 'Опасная смена траектории',
        status: 'Confirmed',
      }),
    ],
    status: 'Active',
  }

  const completedEvent1: Event = {
    id: generateId('event'),
    title: 'Тренировочная сессия — утро',
    date: '2026-05-30',
    time: '10:00',
    city: CITY,
    trackType: 'closed',
    marshals: marshalsB,
    assignments: createAssignments(marshalsB),
    incidents: [
      createIncident({
        time: '10:14:03',
        violation: 'Разворот на трассе',
        status: 'Confirmed',
      }),
      createIncident({
        time: '10:32:47',
        violation: 'Срез шиканны',
        status: 'Rejected',
      }),
    ],
    status: 'Completed',
  }

  const completedEvent2: Event = {
    id: generateId('event'),
    title: 'Ночной спринт',
    date: '2026-05-10',
    time: '21:00',
    city: CITY,
    trackType: 'open',
    marshals: marshalsA.slice(0, 3),
    assignments: createAssignments(marshalsA.slice(0, 3)),
    incidents: [
      createIncident({
        time: '21:07:55',
        violation: 'Нарушение границ пит-лейн',
        status: 'Confirmed',
      }),
    ],
    status: 'Completed',
  }

  return [activeEvent, completedEvent1, completedEvent2]
}

