import { useMemo, useRef, useState } from 'react'
import styles from '../../styles/components/RecordingButton.module.css'
import { createMediaRecordingController } from '../../services/mediaRecorder'

export function RecordingButton({
  stream,
  onStart,
  onStop,
}: {
  stream: MediaStream
  onStart: () => void
  onStop: () => void
}) {
  const controllerRef = useRef<ReturnType<typeof createMediaRecordingController> | null>(null)
  const [recording, setRecording] = useState(false)

  const controller = useMemo(() => {
    const c = createMediaRecordingController(stream, { onStop })
    controllerRef.current = c
    return c
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stream])

  const toggle = async () => {
    if (!recording) {
      setRecording(true)
      onStart()
      await controller.start()
      return
    }
    await controller.stop()
    setRecording(false)
  }

  return (
    <button
      type="button"
      className={`${styles.button} ${recording ? styles.active : ''}`}
      onClick={() => void toggle()}
      aria-label={recording ? 'Остановить запись' : 'Начать запись'}
    >
      <div className={styles.icon}>
        <div className={styles.micBody} />
        <div className={styles.micStem} />
        <div className={styles.micBase} />
      </div>
    </button>
  )
}

