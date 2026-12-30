import type { EventName } from '#shared/events'

export function countEvent(name: EventName) {
  if (import.meta.server || !useRuntimeConfig().public.countEvents) return
  if (navigator.doNotTrack === '1' || ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)) return
  // Only the event category goes to this site's counter.
  void fetch('/api/count/' + name, {
    method: 'POST', credentials: 'omit', keepalive: true, referrerPolicy: 'no-referrer',
    headers: { 'X-FOSE-Event': '1' }
  }).catch(() => {})
}
