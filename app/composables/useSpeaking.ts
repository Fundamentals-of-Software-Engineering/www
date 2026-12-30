import { schedule, type Appearance } from '~/data/speaking'

export function useSpeaking(events?: Appearance[]) {
  const today = useState('speaking-day', () => new Date().toISOString().slice(0, 10))
  return schedule(today.value, events)
}
