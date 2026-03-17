import { useEffect, useMemo, useState } from 'react'
import { RecordingButton } from '../../components/audio/RecordingButton'
import { useToast } from '../../components/ui/useToast'

export function RecordingScreen({ stream }: { stream: MediaStream }) {
  const toast = useToast()
  const [seconds, setSeconds] = useState(0)
  const [recording, setRecording] = useState(false)

  useEffect(() => {
    if (!recording) return
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(t)
  }, [recording])

  const mmss = useMemo(() => {
    const mm = Math.floor(seconds / 60)
      .toString()
      .padStart(2, '0')
    const ss = Math.floor(seconds % 60)
      .toString()
      .padStart(2, '0')
    return `${mm}:${ss}`
  }, [seconds])

  return (
    <div style={{ textAlign: 'center' }}>
      <RecordingButton
        stream={stream}
        onStart={() => {
          setSeconds(0)
          setRecording(true)
        }}
        onStop={() => {
          setRecording(false)
          setSeconds(0)
          toast.push('Сообщение отправлено', 'success')
        }}
      />

      {recording ? (
        <div style={{ marginTop: 18, fontSize: 14, color: 'var(--color-text-muted)' }}>
          Запись… <span style={{ color: 'var(--color-text)' }}>{mmss}</span>
        </div>
      ) : (
        <div style={{ marginTop: 18, fontSize: 13, color: 'var(--color-text-muted)' }}>
          Нажмите на микрофон, чтобы записать сообщение
        </div>
      )}
    </div>
  )
}

