import type { CakeConfig, Catalog } from '@/types';
import { fmtPlus } from '@/utils/format';
import PickCard from '@/components/ui/PickCard';
import StepWrapper from './StepWrapper';
import s from './Steps.module.css';

interface Props {
  config: CakeConfig;
  catalog: Catalog;
  onUpdate: (key: 'message' | 'customMessage', v: string) => void;
}

export default function StepMessage({ config, catalog, onUpdate }: Props) {
  return (
    <StepWrapper step={5} label="Mensaje en el pastel">
      <div
        className={s.gridWide}
        style={{ marginBottom: config.message === 'custom' ? '.75rem' : '0' }}>
        {catalog.messages.map((m) => (
          <PickCard
            key={m.id}
            active={config.message === m.id}
            onClick={() => onUpdate('message', m.id)}
            name={m.label}
            price={m.extraPrice > 0 ? fmtPlus(m.extraPrice) : undefined}
          />
        ))}
      </div>
      {config.message === 'custom' && (
        <input
          className={s.input}
          type="text"
          placeholder="Escribe tu mensaje personalizado…"
          value={config.customMessage}
          onChange={(e) => onUpdate('customMessage', e.target.value)}
          maxLength={120}
        />
      )}
    </StepWrapper>
  );
}
