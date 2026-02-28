import type { CakeConfig, Catalog } from '@/types';
import { fmt } from '@/utils/format';
import s from './OrderSummary.module.css';

interface Props { config: CakeConfig; catalog: Catalog; total: number; }

export default function OrderSummary({ config, catalog, total }: Props) {
  const size   = catalog.sizes.find((x) => x.id === config.size);
  const flavor = catalog.flavors.find((x) => x.id === config.flavor);
  const frost  = catalog.frostings.find((x) => x.id === config.frosting);
  const tops   = config.toppings
    .map((tid) => catalog.toppings.find((t) => t.id === tid)?.label)
    .filter(Boolean) as string[];
  const msg    = catalog.messages.find((x) => x.id === config.message);

  return (
    <div className={s.box}>
      <Row l="Tamaño"     v={`${size?.label} — ${size?.description}`} />
      <Row l="Sabor"      v={flavor?.label ?? ''} />
      <Row l="Cobertura"  v={frost?.label  ?? ''} />
      {tops.length > 0 && <Row l="Decoraciones" v={tops.join(', ')} />}
      {config.message !== 'none' && (
        <Row
          l="Mensaje"
          v={config.message === 'custom' && config.customMessage
            ? `${msg?.label} — "${config.customMessage}"`
            : (msg?.label ?? '')}
        />
      )}
      {config.notes && <Row l="Notas" v={config.notes} />}
      <div className={`${s.row} ${s.total}`}>
        <span>Total estimado</span>
        <span className={s.price}>{fmt(total)}</span>
      </div>
    </div>
  );
}

function Row({ l, v }: { l: string; v: string }) {
  return (
    <div className={s.row}>
      <span className={s.label}>{l}</span>
      <span className={s.val}>{v}</span>
    </div>
  );
}
