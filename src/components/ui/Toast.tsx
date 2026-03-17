import { useCallback, useMemo, useState } from 'react'
import styles from '../../styles/components/Toast.module.css'
import type { ToastItem, ToastVariant } from './toastCore'
import { ToastContext } from './toastCore'

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])

  const push = useCallback((title: string, variant: ToastVariant = 'info') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
    setItems((prev) => [...prev, { id, title, variant }])
    window.setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id))
    }, 2400)
  }, [])

  const value = useMemo(() => ({ push }), [push])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className={styles.stack} aria-live="polite" aria-relevant="additions">
        {items.map((t) => (
          <div
            key={t.id}
            className={`${styles.toast} ${styles[`variant_${t.variant}`]}`}
          >
            {t.title}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

