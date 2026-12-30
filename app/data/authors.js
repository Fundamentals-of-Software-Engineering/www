export const authors = [
  {
    slug: 'nathaniel-schutta',
    name: 'Nathaniel Schutta',
    role: 'Architect & Author',
    bio: [
      'Nate is a software architect and Java Champion focused on cloud computing, developer happiness, and usability. As an adjunct professor at the University of Minnesota, he teaches students how to evaluate new technology.',
      'A frequent conference speaker, Nate coauthored Presentation Patterns with Neal Ford and Matthew McCullough. He also wrote Thinking Architecturally and Responsible Microservices.'
    ],
    image: '/images/avatars/nateschutta.jpg',
    twitter: 'https://twitter.com/ntschutta',
    bluesky: 'https://bsky.app/profile/nts.bsky.social',
    linkedin: 'https://www.linkedin.com/in/ntschutta',
    website: 'https://ntschutta.io',
    projects: [
      {
        name: 'Fundamentals of Software Engineering',
        description: 'A comprehensive guide for aspiring engineers',
        link: '/'
      }
    ]
  },
  {
    slug: 'dan-vega',
    name: 'Dan Vega',
    role: 'Developer Advocate & Author',
    bio: [
      'Dan is a Spring Developer Advocate at Broadcom and a Java Champion. A self-taught programmer, he spent evenings studying Java while working at a San Francisco startup. More than two decades later, he still shares what he learns as he writes software.',
      'The people who helped Dan get started inspired him to teach. He now reaches developers through his blog, YouTube videos, courses, and talks at conferences and user groups.'
    ],
    image: '/images/avatars/danvega.png',
    twitter: 'https://twitter.com/therealdanvega',
    bluesky: 'https://bsky.app/profile/danvega.dev',
    linkedin: 'https://www.linkedin.com/in/danvega',
    website: 'https://www.danvega.dev',
    youtube: 'https://www.youtube.com/@DanVega',
    github: 'https://github.com/danvega',
    projects: [
      {
        name: 'Fundamentals of Software Engineering',
        description: 'A comprehensive guide for aspiring engineers',
        link: '/'
      }
    ]
  }
]

export function getAllAuthors() {
  return authors
}

export function getAuthorBySlug(slug) {
  return authors.find(author => author.slug === slug)
}
