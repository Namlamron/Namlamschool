export type AccountRole = 'creator' | 'professional' | 'student' | 'sponsor'

export interface PortfolioItem {
  id: string
  title: string
  format: string
  description: string
  placeholder?: boolean
  color: string
}

export interface Professional {
  id: string
  name: string
  handle: string
  initials: string
  discipline: string
  skills: string[]
  level: 'Emerging' | 'Intermediate' | 'Experienced'
  availability: 'Available' | 'Limited' | 'Unavailable'
  workTypes: string[]
  software: string[]
  student: boolean
  location: 'Remote' | 'Local' | 'Hybrid'
  bio: string
  accent: string
  portfolio: PortfolioItem[]
}

export interface Creator {
  id: string
  name: string
  handle: string
  initials: string
  categories: string[]
  platforms: string[]
  bio: string
  team: string[]
  openOpportunityIds: string[]
  preferences: string[]
  accent: string
  illustrative?: boolean
}

export interface Opportunity {
  id: string
  creatorId: string
  creatorName: string
  title: string
  summary: string
  description: string
  type: 'One-time' | 'Recurring' | 'Long-term' | 'Collaboration' | 'Internship'
  paid: boolean
  compensation: string
  skills: string[]
  location: 'Remote' | 'Local' | 'Hybrid'
  studentFriendly: boolean
  posted: string
  expectations: string[]
  application: string
}

export interface Challenge {
  id: string
  title: string
  type: 'Standardized' | 'Creator-specific'
  discipline: string
  host: string
  brief: string
  materials: string[]
  submissions: number
  deadline: string
  color: string
}

export interface Campaign {
  id: string
  sponsor: string
  title: string
  category: string
  brief: string
  eligibility: string[]
  compensation: string
  deadline: string
  color: string
}

export interface Message {
  id: string
  sender: 'me' | 'them'
  body: string
  time: string
}

export interface DemoState {
  activeRole: AccountRole
  savedIds: string[]
  applications: { opportunityId: string; status: string; date: string }[]
  postedOpportunities: Opportunity[]
  messages: Record<string, Message[]>
  challengeSubmissions: string[]
  sponsorApplications: string[]
  profile: { displayName: string; headline: string; bio: string }
}
