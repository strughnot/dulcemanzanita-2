import type { CakeConfig, Catalog } from '@/types';
import { fmt } from '@/utils/format';
import PickCard from '@/components/ui/PickCard';
import StepWrapper from './StepWrapper';
import s from './Steps.module.css';

const EMOJIS: Record<string, string> = { mini:'🧁', small:'🎂', medium:'🎂', large:'🎂' };

interface Props { config: CakeConfig; catalog: Catalog; onUpdate: (v: string) => void; }

export default function StepSize({ config, catalog, onUpdate }: Props) {
  return (
    <StepWrapper step={1} label="Elige el tamaño">
      <div className={s.grid}>
        {catalog.sizes.map((sz) => (
          <PickCard
            key={sz.id}
            active={config.size === sz.id}
            onClick={() => onUpdate(sz.id)}
            emoji={EMOJIS[sz.id] ?? '🎂'}
            name={sz.label}
            desc={sz.description}
            price={fmt(sz.price)}
          />
        ))}
      </div>
    </StepWrapper>
  );
}
