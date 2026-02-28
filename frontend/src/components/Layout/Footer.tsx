import s from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="about" className={s.footer}>
      <div className={s.inner}>
        <div className={s.brand}>🍰 DulceManzanita</div>
        <p className={s.tagline}>
          Pasteles artesanales hechos con amor, para cada momento especial de tu vida.
        </p>
        <p className={s.copy}>© {new Date().getFullYear()} DulceManzanita — Todos los derechos reservados</p>
      </div>
    </footer>
  );
}
