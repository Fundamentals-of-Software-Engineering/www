export function audioTime(seconds: number) {
  const time = Math.max(0, Math.floor(seconds))
  const minutes = Math.floor(time / 60)
  const pad = (value: number) => String(value).padStart(2, '0')
  return (minutes >= 60 ? Math.floor(minutes / 60) + ':' + pad(minutes % 60) : minutes) + ':' + pad(time % 60)
}
