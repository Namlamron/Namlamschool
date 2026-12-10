import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { DemoProvider } from '../state/DemoContext'
import type { Opportunity } from '../types'
import { OpportunityCard } from './Ui'

const opportunity: Opportunity = {
  id: 'test-opportunity', creatorId: 'creator', creatorName: 'Test Creator', title: 'Test creative brief',
  summary: 'A test brief.', description: 'A test brief.', type: 'One-time', paid: true,
  compensation: '$500 fixed', skills: ['Editing'], location: 'Remote', studentFriendly: false,
  posted: 'Today', expectations: ['One deliverable'], application: 'Send a sample.',
}

describe('OpportunityCard', () => {
  it('links to the opportunity board when no inline detail handler is provided', () => {
    render(<MemoryRouter><DemoProvider><OpportunityCard opportunity={opportunity}/></DemoProvider></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'View opportunity' })).toHaveAttribute('href', '/app/opportunities')
  })
})
