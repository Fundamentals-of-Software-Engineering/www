import { defineStore } from 'pinia'

export const useAudioStore = defineStore('audio', () => {
  const { history, save } = useListeningHistory()
  const state = reactive({
    track: null, position: 0, duration: 0,
    playing: false, failed: false, speed: 1, muted: false,
  })
  let audio
  let lastSaved = 0

  function progress(track) {
    if (state.track?.slug === track.slug) return state.position
    const time = history.value.find(item => item.id === track.slug)?.seconds ?? 0
    return time < track.duration ? time : 0
  }

  function record() {
    if (!state.track || !audio?.readyState || state.failed) return
    save(state.track.slug, audio.ended ? 0 : Math.floor(state.position))
    lastSaved = Date.now()
  }

  function pause() {
    audio?.pause()
    state.playing = false
  }

  function close() {
    record()
    const old = audio
    audio = undefined
    if (old) {
      old.pause()
      old.removeAttribute('src')
      old.load()
    }
    Object.assign(state, { track: null, position: 0, duration: 0, playing: false, failed: false })
  }

  function seek(time) {
    if (!audio || !Number.isFinite(time)) return
    state.position = Math.max(0, Math.min(time, state.duration))
    if (audio.readyState) audio.currentTime = state.position
  }

  function load(track, start) {
    close()
    const { id, slug, shortTitle, duration, audioUrl } = track
    state.track = { id, slug, shortTitle, duration, audioUrl }
    state.duration = track.duration
    const media = new Audio()
    audio = media
    seek(start)
    media.muted = state.muted
    media.onloadedmetadata = () => {
      if (media !== audio) return
      if (Number.isFinite(media.duration)) state.duration = media.duration
      if (state.position) seek(state.position < state.duration ? state.position : 0)
    }
    media.ontimeupdate = () => {
      if (media !== audio || !media.readyState) return
      state.position = media.currentTime
      if (Date.now() - lastSaved >= 5000) record()
    }
    media.onseeked = () => { if (media === audio) record() }
    media.onplay = () => { if (media === audio) state.playing = true }
    media.addEventListener('playing', () => { if (media === audio) countEvent('podcast-play') }, { once: true })
    media.onpause = media.onended = () => {
      if (media !== audio || !media.paused) return
      state.playing = false
      if (!media.readyState) return
      state.position = media.ended ? 0 : media.currentTime
      record()
    }
    media.onerror = () => {
      if (media !== audio) return
      state.failed = true
      state.playing = false
    }
    media.src = track.audioUrl
    media.playbackRate = state.speed
    return media
  }

  function play(track, start) {
    let media = audio
    if (!media || state.track?.slug !== track.slug || state.failed) {
      media = load(track, start ?? progress(track))
    } else if (start !== undefined) {
      seek(start)
    }
    state.playing = true
    media.play().catch(error => {
      if (media !== audio || error.name === 'AbortError') return
      state.failed = true
      state.playing = false
    })
  }

  function toggle(track) {
    if (state.track?.slug === track.slug && state.playing) pause()
    else play(track)
  }

  watch(() => state.speed, speed => { if (audio) audio.playbackRate = speed })
  watch(() => state.muted, muted => { if (audio) audio.muted = muted })
  return { state, toggle, play, pause, seek, close, progress, record }
})
