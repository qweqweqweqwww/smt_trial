import { QRCodeCanvas } from 'qrcode.react'
import { useCallback } from 'react'
import type { Event } from '../../domain/types'
import { Button } from '../ui/Button'
import styles from '../../styles/components/QRPrintPanel.module.css'

export function QRPrintPanel({
  event,
  onClose,
}: {
  event: Event
  onClose?: () => void
}) {
  const handleCopy = useCallback((url: string) => {
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(url)
    }
  }, [])

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <div className={styles.title}>QR для маршалов</div>
          <div className={styles.subtitle}>
            {event.title} · {event.date} {event.time}
          </div>
        </div>
        <div className={styles.actions}>
          <Button variant="secondary" onClick={() => window.print()}>
            Печать
          </Button>
          {onClose ? (
            <Button variant="ghost" onClick={onClose}>
              Закрыть
            </Button>
          ) : null}
        </div>
      </div>

      <div className={styles.grid}>
        {event.marshals.map((m) => {
          const tokenUrl = `${window.location.origin}/marshal/demo-token-${m.id}`
          return (
            <div key={m.id} className={styles.card}>
              <div className={styles.name}>
                {m.firstName} {m.lastName}
              </div>
              <div className={styles.qr}>
                <QRCodeCanvas value={tokenUrl} size={160} includeMargin />
              </div>
              <button
                type="button"
                className={styles.link}
                onClick={() => handleCopy(tokenUrl)}
              >
                Скопировать ссылку
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

