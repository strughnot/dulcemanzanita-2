import { ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cart.store';
import s from './Navbar.module.css';

export default function Navbar() {
  const count      = useCartStore((st) => st.totalItems());
  const toggleCart = useCartStore((st) => st.toggleCart);

  return (
    <header className={s.nav}>
      <div className={s.brand}>
        <span className={s.brandIcon}>🍰</span>
        DulceManzanita
      </div>

      <nav className={s.links}>
        <a href="#builder">Armar pastel</a>
        <a href="#about">Nosotros</a>
      </nav>

      <button className={s.cartBtn} onClick={toggleCart} aria-label="Abrir carrito">
        <ShoppingBag size={17} />
        <span>Carrito</span>
        {count > 0 && <span className={s.badge}>{count}</span>}
      </button>
    </header>
  );
}
