export interface Workshop {
  slug: string
  title: string
  event: string
  format: 'Workshop' | 'Keynote'
  date: Date
  time?: string
  duration?: string
  venue: string
  address: string
  city: string
  description: string
  slidesUrl?: string
  eventUrl?: string
  hasSetup?: boolean
  tagline?: string
}

const title = 'Fundamentals of Software Engineering in the Age of AI'

export const workshops: Workshop[] = [
  {
    slug: 'qcon-sf-2026',
    eventUrl: 'https://qconsf.com/training/nov2026/fundamentals-software-engineering-age-ai',
    title,
    event: 'QCon San Francisco',
    format: 'Workshop',
    date: new Date('2026-11-19T13:00:00-08:00'),
    time: '1:00 PM PST',
    duration: '3 hours',
    city: 'San Francisco, CA',
    venue: 'Marina, Hyatt Regency San Francisco',
    address: '5 Embarcadero Center, San Francisco, CA 94111',
    hasSetup: true,
    description: 'Review an AI-generated pull request in Spring PetClinic and catch mistakes that passed the tests.'
  },
  {
    slug: 'porto-tech-hub-2026',
    title,
    event: 'Porto Tech Hub Conference',
    format: 'Keynote',
    date: new Date('2026-11-10T12:00:00Z'),
    city: 'Porto, Portugal',
    venue: 'Alfândega do Porto',
    address: 'Rua Nova da Alfândega, 4050-430 Porto, Portugal',
    tagline: 'The fundamentals didn’t change. The ratio did.',
    eventUrl: 'https://portotechhub.com/conference-2026/',
    slidesUrl: '/workshops/porto-tech-hub-2026/slides.pdf',
    description: 'When writing code gets cheaper, where does the work go? Nate and Dan look at the cost of owning software.'
  },
  {
    slug: 'dev2next-2026',
    eventUrl: 'https://www.dev2next.com/register',
    title,
    event: 'Dev2Next',
    format: 'Workshop',
    date: new Date('2026-10-12T09:00:00-06:00'),
    time: '9:00 AM MDT',
    duration: '8 hours',
    city: 'Lone Tree, CO',
    venue: 'Denver Marriott South at Park Meadows',
    address: '10345 Park Meadows Drive, Lone Tree, CO 80124 (Lonetree room)',
    hasSetup: true,
    description: 'Build the same feature twice with a coding agent. Compare the results of a one-line prompt and a written spec.'
  },
  {
    slug: 'arc-of-ai-2026',
    eventUrl: 'https://www.arcofai.com/register',
    title,
    event: 'Arc of AI',
    format: 'Workshop',
    date: new Date('2026-04-13T09:00:00-05:00'),
    time: '9:00 AM CDT',
    duration: '8 hours',
    city: 'Round Rock, TX',
    venue: 'Austin Marriott North',
    address: '2600 La Frontera Blvd, Round Rock, TX 78681',
    description: 'Explore an unfamiliar codebase, refactor a method, and evaluate an AI-generated plan for a new feature.'
  },
  {
    slug: 'devnexus-2026',
    eventUrl: 'https://devnexus.com/events/fundamentals-of-software-engineering-in-the-age-of-ai-workshop',
    title,
    event: 'DevNexus',
    format: 'Workshop',
    date: new Date('2026-03-04T09:00:00-05:00'),
    time: '9:00 AM EST',
    duration: '8 hours',
    city: 'Atlanta, GA',
    venue: 'Georgia World Congress Center',
    address: '285 Andrew Young International Blvd NW, Atlanta, GA 30313',
    description: 'Identify code smells, build a personal technology radar, and research your next role with NotebookLM.'
  },
  {
    slug: 'qcon-sf-2025',
    eventUrl: 'https://qconsf.com/training/nov2025/fundamentals-software-engineering-age-ai',
    title,
    event: 'QCon San Francisco',
    format: 'Workshop',
    date: new Date('2025-11-20T13:00:00-08:00'),
    time: '1:00 PM PST',
    duration: '3 hours',
    city: 'San Francisco, CA',
    venue: 'Seacliff CD, Hyatt Regency San Francisco',
    address: '5 Embarcadero Center, San Francisco, CA 94111',
    slidesUrl: '/workshops/qcon-sf-2025/slides.pdf',
    description: 'Trace a request through Spring PetClinic and plan how to add a weight-tracking feature.'
  }
]

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })
export const workshopDate = (date: Date) => dateFormat.format(date)
