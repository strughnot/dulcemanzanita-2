import { X } from 'lucide-react';
import type { CartItem as CartItemType, Catalog } from '@/types';
import { fmt } from '@/utils/format';
import s from './CartItem.module.css';

interface Props { item: CartItemType; index: number; catalog: Catalog; onRemove: (id:string)=>void; }

export default function CartItem({ item, index, catalog, onRemove }: Props) {
  const size   = catalog.sizes.find((x) => x.id === item.size);
  const flavor = catalog.flavors.find((x) => x.id === item.flavor);
  const frost  = catalog.frostings.find((x) => x.id === item.frosting);
  const tops   = item.toppings.map((tid) => catalog.toppings.find((t) => t.id === tid)?.label).filter(Boolean);

  return (
    <div className={s.item}>
      <button className={s.rm} onClick={() => onRemove(item.id)} aria-label="Eliminar">
        <X size={13} />
      </button>
      <div className={s.title}>🎂 Pastel {index}</div>
      <div className={s.detail}>
        {size?.label} · {size?.description}<br />
        Sabor: {flavor?.label}<br />
        Cobertura: {frost?.label}<br />
        {tops.length > 0 && <>Decoraciones: {tops.join(', ')}<br /></>}
        {item.notes && <>Notas: {item.notes}</>}
      </div>
      <div className={s.price}>{fmt(item.subtotal)}</div>
    </div>
  );
}
