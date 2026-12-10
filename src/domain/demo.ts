import type { AccountRole, DemoState, Opportunity } from '../types'

export const initialDemoState: DemoState = {
  activeRole: 'professional',
  savedIds: ['opp-motion'],
  applications: [],
  postedOpportunities: [],
  challengeSubmissions: [],
  sponsorApplications: [],
  profile: {
    displayName: 'Jordan Lee',
    headline: 'Emerging editor & motion designer',
    bio: 'I turn long-form stories into focused, energetic moments for online audiences.',
  },
  messages: {
    rich: [
      { id: 'm1', sender: 'them', body: 'Hi! I would be glad to talk through the short-form workflow and what a test package could look like.', time: '10:24 AM' },
    ],
    monarch: [
      { id: 'm2', sender: 'them', body: 'Thanks for saving the brief. Feel free to send a portfolio or a challenge submission.', time: 'Yesterday' },
    ],
  },
}

export type DemoAction =
  | { type: 'SWITCH_ACCOUNT'; role: AccountRole }
  | { type: 'SAVE_ITEM'; id: string }
  | { type: 'APPLY'; opportunityId: string }
  | { type: 'POST_OPPORTUNITY'; opportunity: Opportunity }
  | { type: 'SEND_MESSAGE'; conversationId: string; body: string }
  | { type: 'SUBMIT_CHALLENGE'; challengeId: string }
  | { type: 'APPLY_SPONSOR'; campaignId: string }
  | { type: 'UPDATE_PROFILE'; profile: DemoState['profile'] }
  | { type: 'RESET' }

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'SWITCH_ACCOUNT': return { ...state, activeRole: action.role }
    case 'SAVE_ITEM': return state.savedIds.includes(action.id) ? state : { ...state, savedIds: [...state.savedIds, action.id] }
    case 'APPLY':
      if (state.applications.some((item) => item.opportunityId === action.opportunityId)) return state
      return { ...state, applications: [...state.applications, { opportunityId: action.opportunityId, status: 'Submitted', date: 'Today' }] }
    case 'POST_OPPORTUNITY': return { ...state, postedOpportunities: [action.opportunity, ...state.postedOpportunities] }
    case 'SEND_MESSAGE': {
      const body = action.body.trim()
      if (!body) return state
      const message = { id: `msg-${Date.now()}`, sender: 'me' as const, body, time: 'Now' }
      return { ...state, messages: { ...state.messages, [action.conversationId]: [...(state.messages[action.conversationId] ?? []), message] } }
    }
    case 'SUBMIT_CHALLENGE':
      return state.challengeSubmissions.includes(action.challengeId) ? state : { ...state, challengeSubmissions: [...state.challengeSubmissions, action.challengeId] }
    case 'APPLY_SPONSOR':
      return state.sponsorApplications.includes(action.campaignId) ? state : { ...state, sponsorApplications: [...state.sponsorApplications, action.campaignId] }
    case 'UPDATE_PROFILE': return { ...state, profile: action.profile }
    case 'RESET': return structuredClone(initialDemoState)
  }
}
