import type { CakeConfig } from '@/types';
import StepWrapper from './StepWrapper';
import s from './Steps.module.css';

interface Props { config: CakeConfig; onUpdate: (v: string) => void; }

export default function StepNotes({ config, onUpdate }: Props) {
  return (
    <StepWrapper step={6} label="Notas especiales (opcional)">
      <textarea
        className={s.input}
        rows={3}
        placeholder="Alergias, colores específicos, temática, fecha de entrega…"
        value={config.notes}
        onChange={(e) => onUpdate(e.target.value)}
        maxLength={500}
      />
    </StepWrapper>
  );
}
