import type { SelectHTMLAttributes, ReactNode } from 'react'
import styles from '../../styles/components/Select.module.css'

interface Option {
  value: string
  label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  hint?: string
  options: Option[]
  rightSlot?: ReactNode
}

export function Select({
  label,
  hint,
  options,
  rightSlot,
  className,
  ...rest
}: SelectProps) {
  return (
    <label className={styles.wrapper}>
      {label ? <span className={styles.label}>{label}</span> : null}
      <div className={styles.control}>
        <select className={`${styles.select} ${className ?? ''}`} {...rest}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className={styles.chevron}>▾</span>
        {rightSlot ? <span className={styles.rightSlot}>{rightSlot}</span> : null}
      </div>
      {hint ? <span className={styles.hint}>{hint}</span> : null}
    </label>
  )
}

