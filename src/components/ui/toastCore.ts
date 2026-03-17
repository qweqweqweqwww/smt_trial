import { createContext } from 'react'

export type ToastVariant = 'success' | 'info' | 'danger'

export interface ToastItem {
  id: string
  title: string
  variant: ToastVariant
}

export interface ToastContextValue {
  push: (title: string, variant?: ToastVariant) => void
}

export const ToastContext = createContext<ToastContextValue | undefined>(
  undefined,
)

