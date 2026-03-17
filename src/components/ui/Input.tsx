import type { InputHTMLAttributes } from 'react'
import styles from '../../styles/components/Input.module.css'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
}

export function Input({ label, hint, className, ...rest }: InputProps) {
  return (
    <label className={styles.wrapper}>
      {label ? <span className={styles.label}>{label}</span> : null}
      <input className={`${styles.input} ${className ?? ''}`} {...rest} />
      {hint ? <span className={styles.hint}>{hint}</span> : null}
    </label>
  )
}

