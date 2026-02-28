import type { CakeConfig, Catalog } from '@/types';
import { fmtPlus } from '@/utils/format';
import PickCard from '@/components/ui/PickCard';
import StepWrapper from './StepWrapper';
import s from './Steps.module.css';

interface Props { config: CakeConfig; catalog: Catalog; onUpdate: (v: string) => void; }

export default function StepFrosting({ config, catalog, onUpdate }: Props) {
  return (
    <StepWrapper step={3} label="Cobertura">
      <div className={s.gridWide}>
        {catalog.frostings.map((f) => (
          <PickCard
            key={f.id}
            active={config.frosting === f.id}
            onClick={() => onUpdate(f.id)}
            name={f.label}
            price={f.extraPrice > 0 ? fmtPlus(f.extraPrice) : undefined}
          />
        ))}
      </div>
    </StepWrapper>
  );
}
