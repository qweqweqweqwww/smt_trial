import styles from '../../styles/components/Stepper.module.css'

export interface StepperStep {
  id: string
  title: string
  isDone?: boolean
  isActive?: boolean
}

export function Stepper({ steps }: { steps: StepperStep[] }) {
  return (
    <div className={styles.stepper}>
      {steps.map((step, index) => {
        const stateClass = step.isActive
          ? styles.active
          : step.isDone
            ? styles.done
            : styles.todo
        return (
          <div key={step.id} className={`${styles.step} ${stateClass}`}>
            <div className={styles.bubble}>{index + 1}</div>
            <div className={styles.title}>{step.title}</div>
          </div>
        )
      })}
    </div>
  )
}

