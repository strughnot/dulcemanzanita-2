import type { CakeConfig, Catalog } from '@/types';
import { fmtPlus } from '@/utils/format';
import PickCard from '@/components/ui/PickCard';
import StepWrapper from './StepWrapper';
import s from './Steps.module.css';

interface Props { config: CakeConfig; catalog: Catalog; onUpdate: (v: string) => void; }

export default function StepFlavor({ config, catalog, onUpdate }: Props) {
  return (
    <StepWrapper step={2} label="Sabor del bizcocho">
      <div className={s.gridWide}>
        {catalog.flavors.map((f) => (
          <PickCard
            key={f.id}
            active={config.flavor === f.id}
            onClick={() => onUpdate(f.id)}
            colorDot={f.colorHex}
            name={f.label}
            price={f.extraPrice > 0 ? fmtPlus(f.extraPrice) : undefined}
          />
        ))}
      </div>
    </StepWrapper>
  );
}
