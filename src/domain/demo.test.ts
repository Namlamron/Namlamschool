import { describe, expect, it } from 'vitest'
import { demoReducer, initialDemoState } from './demo'
import { filterOpportunities, filterProfessionals } from './filters'
import type { Opportunity, Professional } from '../types'

const professional: Professional = {
  id: 'p1', name: 'Avery', handle: '@avery', initials: 'AV', discipline: 'Video editor',
  skills: ['Short-form editing', 'Captions'], level: 'Emerging', availability: 'Available',
  workTypes: ['One-time', 'Recurring'], software: ['DaVinci Resolve'], student: true,
  location: 'Remote', bio: 'Editor', accent: '#5f8cff', portfolio: [],
}

const opportunity: Opportunity = {
  id: 'o1', creatorId: 'c1', creatorName: 'Monarch', title: 'Short-form video editor',
  summary: 'Edit clips', description: 'Edit vertical clips.', type: 'Recurring', paid: true,
  compensation: '$250–$400 per package', skills: ['Short-form editing'], location: 'Remote',
  studentFriendly: true, posted: '2 days ago', expectations: ['Two clips'], application: 'Portfolio',
}

describe('professional filters', () => {
  it('matches case-insensitive terms across names, disciplines, skills, and software', () => {
    expect(filterProfessionals([professional], { query: 'resolve' })).toEqual([professional])
    expect(filterProfessionals([professional], { query: 'AVERY' })).toEqual([professional])
  })

  it('combines student, availability, and work-location filters', () => {
    expect(filterProfessionals([professional], { studentOnly: true, availability: 'Available', location: 'Remote' })).toHaveLength(1)
    expect(filterProfessionals([professional], { studentOnly: true, location: 'Local' })).toHaveLength(0)
  })
})

describe('opportunity filters', () => {
  it('distinguishes paid work from unpaid collaborations', () => {
    expect(filterOpportunities([opportunity], { paid: 'Paid' })).toEqual([opportunity])
    expect(filterOpportunities([opportunity], { paid: 'Collaboration' })).toHaveLength(0)
  })
})

describe('demo state', () => {
  it('does not duplicate saved items or applications', () => {
    const saved = demoReducer(initialDemoState, { type: 'SAVE_ITEM', id: 'o1' })
    const savedAgain = demoReducer(saved, { type: 'SAVE_ITEM', id: 'o1' })
    const applied = demoReducer(savedAgain, { type: 'APPLY', opportunityId: 'o1' })
    const appliedAgain = demoReducer(applied, { type: 'APPLY', opportunityId: 'o1' })
    expect(savedAgain.savedIds).toEqual(['opp-motion', 'o1'])
    expect(appliedAgain.applications).toHaveLength(1)
  })

  it('adds messages to the selected conversation and switches accounts', () => {
    const messaged = demoReducer(initialDemoState, { type: 'SEND_MESSAGE', conversationId: 'rich', body: 'Let us collaborate.' })
    const switched = demoReducer(messaged, { type: 'SWITCH_ACCOUNT', role: 'student' })
    expect(messaged.messages.rich.at(-1)?.body).toBe('Let us collaborate.')
    expect(switched.activeRole).toBe('student')
  })

  it('reset restores an independent copy of the seed state', () => {
    const changed = demoReducer(initialDemoState, { type: 'SAVE_ITEM', id: 'o1' })
    const reset = demoReducer(changed, { type: 'RESET' })
    expect(reset).toEqual(initialDemoState)
    expect(reset).not.toBe(initialDemoState)
  })
})
