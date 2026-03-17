import { useEffect, useState } from 'react'
import { Button } from '../ui/Button'

export function AudioButton({ label }: { label: string }) {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const t = window.setTimeout(() => setPlaying(false), 1200)
    return () => window.clearTimeout(t)
  }, [playing])

  return (
    <Button
      variant={playing ? 'secondary' : 'ghost'}
      size="sm"
      onClick={() => setPlaying((p) => !p)}
    >
      {playing ? 'Играет…' : 'Проиграть'} · {label}
    </Button>
  )
}

