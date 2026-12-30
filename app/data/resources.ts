import { repoUrl } from './book'

export const collections = [
  {
    id: 'reading', title: 'Reading and changing code', chapters: [2, 3, 6],
    items: [
      { title: 'Book companion repository', source: 'GitHub', href: repoUrl, note: 'Open the folder for the chapter you’re reading to follow along with the examples.' },
      { title: 'What to look for in a code review', source: 'Google', href: 'https://google.github.io/eng-practices/review/reviewer/looking-for.html', note: 'Pick one question about design, complexity, or naming to bring to your next review.' },
      { title: 'Catalog of Refactorings', source: 'Martin Fowler', href: 'https://refactoring.com/catalog/', note: 'Find a small, named change to make when a method is getting hard to read.' }
    ]
  },
  {
    id: 'testing', title: 'Testing and reviewing AI', chapters: [5, 15],
    items: [
      { title: 'The Practical Test Pyramid', source: 'Ham Vocke', href: 'https://martinfowler.com/articles/practical-test-pyramid.html', note: 'Decide which behaviors to test in isolation and which need a running system.' },
      { title: 'Spring PetClinic', source: 'GitHub', href: 'https://github.com/Fundamentals-of-Software-Engineering/spring-petclinic', note: 'Trace a request from the browser to the database in the application we use in our workshops.' },
      { title: 'Code review labs', source: 'QCon San Francisco', href: '/workshops/qcon-sf-2026#labs', note: 'Review an AI-generated pull request and look for a bug that got past the tests.' },
      { title: 'Fundamentals in the Age of AI', source: 'Conference talk', href: '/speaking/fundamentals-in-the-age-of-ai', note: 'Watch the DevNexus session, then discuss how much review a change deserves.' }
    ]
  },
  {
    id: 'architecture', title: 'Architecture and design', chapters: [4, 9],
    items: [
      { title: 'Thinking Architecturally', source: 'Nathaniel Schutta', href: 'https://www.oreilly.com/library/view/thinking-architecturally/9781492034421/', note: 'Explore how to weigh trade-offs before committing your team to a technology.' },
      { title: 'Architectural Decision Records', source: 'Templates', href: 'https://adr.github.io/', note: 'Borrow a template to record the alternatives, context, and consequences of a decision.' },
      { title: 'What Is Software Architecture?', source: 'FOSE Podcast', href: '/podcast/what-is-software-architecture', note: 'Listen for decisions that would be expensive to reverse in your own system.' }
    ]
  },
  {
    id: 'career', title: 'Learning and career growth', chapters: [12, 13, 14],
    items: [
      { title: 'The Pragmatic Programmer', source: 'David Thomas & Andrew Hunt', href: 'https://pragprog.com/titles/tpp20/', note: 'Choose a habit to practice with your team and compare notes at the end of a sprint.' },
      { title: 'Technology Radar', source: 'Thoughtworks', href: 'https://www.thoughtworks.com/radar', note: 'Build a personal shortlist of tools to try, learn more about, or set aside for now.' },
      { title: 'How Developers Can Start Speaking at Conferences', source: 'FOSE Podcast', href: '/podcast/how-developers-can-start-speaking-at-conferences', note: 'Turn a lesson from a project into a proposal for your first conference talk.' }
    ]
  }
]
