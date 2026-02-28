import { X, ShoppingBag } from 'lucide-react';
import { useCartStore }  from '@/store/cart.store';
import { useOrder }      from '@/hooks/useOrder';
import { useCatalog }    from '@/hooks/useCatalog';
import { WaIcon }        from '@/components/ui/WhatsAppFloat';
import { fmt }           from '@/utils/format';
import CartItemCard       from './CartItem';
import s from './CartPanel.module.css';

export default function CartPanel() {
  const isOpen     = useCartStore((st) => st.isOpen);
  const closeCart  = useCartStore((st) => st.closeCart);
  const items      = useCartStore((st) => st.items);
  const removeItem = useCartStore((st) => st.removeItem);
  const totalPrice = useCartStore((st) => st.totalPrice);

  const { submitOrder, isLoading } = useOrder();
  const { data: catalog }          = useCatalog();

  if (!isOpen) return null;

  return (
    <>
      <div className={s.overlay} onClick={closeCart} aria-hidden />
      <aside className={s.panel} aria-label="Carrito de compras">
        {/* header */}
        <div className={s.header}>
          <div className={s.headerTitle}><ShoppingBag size={20} /> Tu pedido</div>
          <button className={s.close} onClick={closeCart} aria-label="Cerrar"><X size={19}/></button>
        </div>

        {/* items */}
        <div className={s.body}>
          {items.length === 0 ? (
            <div className={s.empty}>
              <span className={s.emptyIcon}>🎂</span>
              <p>Tu carrito está vacío.<br />¡Arma tu pastel perfecto!</p>
            </div>
          ) : (
            catalog && items.map((item, i) => (
              <CartItemCard key={item.id} item={item} index={i+1} catalog={catalog} onRemove={removeItem} />
            ))
          )}
        </div>

        {/* footer */}
        {items.length > 0 && (
          <div className={s.footer}>
            <div className={s.total}>
              <span>Total</span>
              <span className={s.totalAmt}>{fmt(totalPrice())}</span>
            </div>
            <button className={s.waBtn} onClick={() => submitOrder()} disabled={isLoading}>
              {isLoading
                ? <span className={s.spinner} />
                : <WaIcon size={21} />}
              {isLoading ? 'Procesando…' : 'Enviar pedido por WhatsApp'}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
