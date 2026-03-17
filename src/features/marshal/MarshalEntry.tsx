import { useEffect, useMemo, useState, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { requestMicrophonePermission } from '../../services/mediaRecorder'
import { PermissionState } from '../../components/marshal/PermissionState'
import { RecordingScreen } from './RecordingScreen'

export function MarshalEntry() {
  const { token } = useParams<{ token: string }>()
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [loading, setLoading] = useState(true)

  const request = useCallback(async () => {
    setLoading(true)
    const next = await requestMicrophonePermission()
    setStream(next)
    setLoading(false)
  }, [])

  useEffect(() => {
    // We intentionally request permissions immediately on entry for the prototype flow.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void request()
  }, [request])

  const displayToken = useMemo(() => token ?? '—', [token])

  if (loading) {
    return (
      <PermissionState
        title="Запрашиваем доступ к микрофону…"
        subtitle={`token: ${displayToken}`}
      />
    )
  }

  if (!stream) {
    return (
      <PermissionState
        title="Нужен доступ к микрофону"
        subtitle="Разрешите микрофон в настройках браузера и нажмите «Попробовать снова»."
        actionLabel="Попробовать снова"
        onAction={() => void request()}
      />
    )
  }

  return <RecordingScreen stream={stream} />
}

