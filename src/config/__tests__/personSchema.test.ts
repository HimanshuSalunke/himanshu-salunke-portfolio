import { describe, expect, it } from 'vitest'
import liveContent from '../../data/site/live-content.json'
import { PERSON_SCHEMA } from '../personSchema'

describe('PERSON_SCHEMA', () => {
  it('matches the current job and profile in live-content.json', () => {
    const [currentJob] = liveContent.experience
    const { profile } = liveContent

    expect(currentJob.title).toContain(PERSON_SCHEMA.jobTitle)
    expect(PERSON_SCHEMA.worksFor.name).toBe(currentJob.company)
    expect(PERSON_SCHEMA.alternateName).toBe(profile.fullName)
    expect(PERSON_SCHEMA.url).toBe(profile.portfolio)
    expect(PERSON_SCHEMA.sameAs).toEqual([profile.github, profile.linkedin, profile.twitter])
  })
})
