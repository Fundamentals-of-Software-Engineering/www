export const eventNames = ['book-amazon', 'book-oreilly', 'podcast-play', 'slides-download', 'resource-open', 'labs-open'] as const
export type EventName = typeof eventNames[number]
