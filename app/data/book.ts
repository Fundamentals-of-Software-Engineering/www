export const oreillyUrl = 'https://learning.oreilly.com/library/view/fundamentals-of-software/9781098143220/'
export const amazonUrl = 'https://www.amazon.com/Fundamentals-Software-Engineering-Coder-Engineer/dp/109814323X/'
export const repoUrl = 'https://github.com/Fundamentals-of-Software-Engineering/book'

// Chapter order follows the published edition. The prompts and exercises are
// companion material for the website.
export const chapters = [
  {
    title: 'Programmer to Engineer',
    question: 'What happens after your pull request gets merged?',
    exercise: 'Pick a feature you shipped. Write down who uses it, who supports it, and how each person would know if it stopped working.',
    episode: { title: 'Hello, Fundamentals', slug: 'hello-fundamentals' }
  },
  {
    title: 'Reading Code',
    question: 'Where do you start in a repository with a thousand files?',
    exercise: 'Choose one button in an app. Trace the click from the event handler to the data it changes. Mark the first place where the code surprised you.'
  },
  {
    title: 'Writing Code',
    question: 'What will the next person need to know to change this function?',
    exercise: 'Ask a teammate to predict what a function does from its name and arguments. Rename the parts that led them astray, then run the tests.'
  },
  {
    title: 'Modeling',
    question: 'How can a sketch expose a design problem before you write code?',
    exercise: 'Draw the steps in a checkout. Add a timeout after payment succeeds but before the order is confirmed. Where would you look to find the true state of the order?'
  },
  {
    title: 'Automated Testing',
    question: 'Which test would have caught the last bug you fixed?',
    exercise: 'Reproduce a bug with the smallest test you can. Watch it fail on the old code and pass on the fix. Change an implementation detail and check that the test still passes.'
  },
  {
    title: 'Exploring and Modifying Unfamiliar Systems',
    question: 'How do you change behavior that nobody on the team remembers building?',
    exercise: 'Find an undocumented edge case. Capture what the system does today in a test, then ask a domain expert whether that behavior should change.',
    episode: { title: 'Why We Hate Legacy Code', slug: 'why-we-hate-legacy-code-and-how-to-work-with-it-anyway' }
  },
  {
    title: 'User Interface Design',
    question: 'Can someone recover from a mistake without starting over?',
    exercise: 'Complete a form using only the keyboard. Deliberately enter one invalid value. Check where focus lands, what the error says, and whether your other entries survive.'
  },
  {
    title: 'Working with Data',
    question: 'Which assumptions about your data can the database enforce?',
    exercise: 'Pick a rule such as one registration per attendee per event. Imagine two requests arriving together. Decide where to enforce the rule and how to handle a duplicate.',
    episode: { title: 'Context Engineering Is Just Data Fundamentals in Disguise', slug: 'context-engineering-is-just-data-fundamentals-in-disguise' }
  },
  {
    title: 'Software Architecture',
    question: 'Which decisions would be expensive to reverse?',
    exercise: 'Write a short decision record for a choice your team made. Include the constraint that mattered most, an alternative you considered, and what would make you revisit it.',
    episode: { title: 'What Is Software Architecture', slug: 'what-is-software-architecture' }
  },
  {
    title: 'To Production',
    question: 'How will you know a release is working for the people who use it?',
    exercise: 'Choose one user action to monitor after a release. Define what a bad result looks like and write down how you would roll back the change.'
  },
  {
    title: 'Powering Up Your Productivity',
    question: 'What keeps pulling you away from the work you planned?',
    exercise: 'Track interruptions for one afternoon. Pick a recurring one and try a small change tomorrow, such as batching notifications or automating a setup step.',
    episode: { title: 'Avoiding Burnout', slug: 'avoiding-burnout' }
  },
  {
    title: 'Learning to Learn',
    question: 'How do you turn a tutorial into a skill you can use on your own?',
    exercise: 'Close the tutorial and rebuild the smallest useful example from memory. Change one requirement and note exactly where you need to consult the docs.',
    episode: { title: 'Why Continuous Learning Is Your Secret Weapon', slug: 'new-year-new-skills-why-continuous-learning-is-your-secret-weapon-in-software-engineering' }
  },
  {
    title: 'Mastering Soft Skills in the Tech World',
    question: 'How would you explain the same technical delay to two different audiences?',
    exercise: 'Write a status update for a teammate and another for a customer. Ask someone to read each one and tell you what they expect to happen next.',
    episode: { title: 'How Developers Can Start Speaking at Conferences', slug: 'how-developers-can-start-speaking-at-conferences' }
  },
  {
    title: 'Career Management',
    question: 'Which parts of your next role could you try in your current job?',
    exercise: 'Choose an activity you want more experience with. Ask to lead one design review, mentor a new teammate, or shadow a manager, then schedule time for feedback.',
    episode: { title: 'Exploring Career Paths for Software Engineers', slug: 'exploring-career-paths-for-software-engineers-with-dan-vega-and-nate-schutta' }
  },
  {
    title: 'The AI-Powered Software Engineer',
    question: 'What evidence would convince you to accept an AI-generated change?',
    exercise: 'Give a coding assistant a small task in a sample project. Review the diff, explain each change, and write a test for an edge case the assistant missed.',
    episode: { title: 'Are You Behind on AI? Probably Not', slug: 'are-you-behind-on-ai-probably-not' }
  }
].map((chapter, index) => ({
  ...chapter,
  number: index + 1,
  label: String(index + 1).padStart(2, '0')
}))

export const readingPaths = [
  { id: 'all', title: 'All chapters', numbers: chapters.map(ch => ch.number) },
  { id: 'code', title: 'Join a new codebase', numbers: [1, 2, 3, 5, 6] },
  { id: 'ship', title: 'Ship a feature', numbers: [4, 5, 7, 8, 9, 10] },
  { id: 'career', title: 'Plan your next role', numbers: [11, 12, 13, 14] },
  { id: 'ai', title: 'Review AI-generated code', numbers: [2, 5, 6, 15] }
]
