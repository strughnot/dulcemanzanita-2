import type { CakeConfig, Catalog } from '@/types';
import { fmtPlus } from '@/utils/format';
import StepWrapper from './StepWrapper';
import s from './Steps.module.css';

interface Props { config: CakeConfig; catalog: Catalog; onToggle: (id: string) => void; }

export default function StepToppings({ config, catalog, onToggle }: Props) {
  return (
    <StepWrapper step={4} label="Decoraciones — selección múltiple">
      <div className={s.tags}>
        {catalog.toppings.map((t) => {
          const active = config.toppings.includes(t.id);
          return (
            <button
              key={t.id}
              className={`${s.tag} ${active ? s.active : ''}`}
              onClick={() => onToggle(t.id)}
              aria-pressed={active}
            >
              {t.emoji} {t.label}
              <span className={s.tagPrice}>{fmtPlus(t.extraPrice)}</span>
            </button>
          );
        })}
      </div>
    </StepWrapper>
  );
}
