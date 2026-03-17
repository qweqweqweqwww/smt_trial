export type RecordingState = 'idle' | 'recording' | 'error'

export interface MediaRecordingController {
  state: RecordingState
  start: () => Promise<void>
  stop: () => Promise<void>
  supportsRealRecording: boolean
}

interface CreateMediaRecorderOptions {
  onError?: (error: Error) => void
  onStop?: () => void
}

export async function requestMicrophonePermission(): Promise<MediaStream | null> {
  if (typeof window === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    return null
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    return stream
  } catch {
    return null
  }
}

export function createMediaRecordingController(
  stream: MediaStream | null,
  options: CreateMediaRecorderOptions = {},
): MediaRecordingController {
  const { onError, onStop } = options
  let state: RecordingState = 'idle'
  let mediaRecorder: MediaRecorder | null = null
  let simulatedTimeout: number | null = null

  const supportsRealRecording =
    typeof window !== 'undefined' &&
    'MediaRecorder' in window &&
    !!stream &&
    stream.getAudioTracks().length > 0

  async function start(): Promise<void> {
    if (state === 'recording') return
    state = 'recording'

    if (supportsRealRecording && stream) {
      try {
        mediaRecorder = new MediaRecorder(stream)
        mediaRecorder.onstop = () => {
          if (onStop) onStop()
        }
        mediaRecorder.onerror = (event) => {
          state = 'error'
          if (onError) onError(event.error)
        }
        mediaRecorder.start()
      } catch (error) {
        state = 'error'
        if (onError && error instanceof Error) {
          onError(error)
        }
      }
      return
    }

    simulatedTimeout = window.setTimeout(() => {
      state = 'idle'
      if (onStop) onStop()
    }, 1000)
  }

  async function stop(): Promise<void> {
    if (state !== 'recording') return
    state = 'idle'

    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop()
    }

    if (simulatedTimeout !== null) {
      window.clearTimeout(simulatedTimeout)
      simulatedTimeout = null
      if (onStop) onStop()
    }
  }

  return {
    get state() {
      return state
    },
    start,
    stop,
    supportsRealRecording,
  }
}

