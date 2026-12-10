import type { Opportunity, Professional } from '../types'

export interface ProfessionalFilters {
  query?: string
  discipline?: string
  level?: string
  availability?: string
  workType?: string
  software?: string
  studentOnly?: boolean
  location?: string
}

export interface OpportunityFilters {
  query?: string
  type?: string
  paid?: 'All' | 'Paid' | 'Collaboration'
  studentOnly?: boolean
}

const includes = (value: string, query: string) => value.toLowerCase().includes(query.toLowerCase())

export function filterProfessionals(items: Professional[], filters: ProfessionalFilters): Professional[] {
  const query = filters.query?.trim() ?? ''
  return items.filter((person) => {
    const searchable = [person.name, person.handle, person.discipline, person.bio, ...person.skills, ...person.software]
    return (!query || searchable.some((value) => includes(value, query)))
      && (!filters.discipline || filters.discipline === 'All' || person.discipline === filters.discipline)
      && (!filters.level || filters.level === 'All' || person.level === filters.level)
      && (!filters.availability || filters.availability === 'All' || person.availability === filters.availability)
      && (!filters.workType || filters.workType === 'All' || person.workTypes.includes(filters.workType))
      && (!filters.software || filters.software === 'All' || person.software.includes(filters.software))
      && (!filters.studentOnly || person.student)
      && (!filters.location || filters.location === 'All' || person.location === filters.location)
  })
}

export function filterOpportunities(items: Opportunity[], filters: OpportunityFilters): Opportunity[] {
  const query = filters.query?.trim() ?? ''
  return items.filter((opportunity) => {
    const searchable = [opportunity.title, opportunity.creatorName, opportunity.summary, opportunity.description, ...opportunity.skills]
    return (!query || searchable.some((value) => includes(value, query)))
      && (!filters.type || filters.type === 'All' || opportunity.type === filters.type)
      && (!filters.paid || filters.paid === 'All' || (filters.paid === 'Paid' ? opportunity.paid : !opportunity.paid))
      && (!filters.studentOnly || opportunity.studentFriendly)
  })
}
