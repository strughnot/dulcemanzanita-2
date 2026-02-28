import type { ReactNode } from 'react';
import s from './StepWrapper.module.css';

interface Props { step: number; label: string; children: ReactNode; }

export default function StepWrapper({ step, label, children }: Props) {
  return (
    <div className={s.wrap}>
      <div className={s.label}>
        <span className={s.num}>{step}</span>
        {label}
      </div>
      {children}
    </div>
  );
}
