import s from './Hero.module.css';

interface Props { onCta: () => void; }

export default function Hero({ onCta }: Props) {
  return (
    <section className={s.hero}>
      {/* ambient orbs */}
      <div className={s.orb1} aria-hidden />
      <div className={s.orb2} aria-hidden />
      <div className={s.orb3} aria-hidden />

      <div className={s.content}>
        <p className={s.eyebrow}>✦ Pasteles artesanales con amor ✦</p>

        <h1 className={s.title}>
          Tu pastel,<br />
          <em>exactamente</em><br />
          como lo sueñas
        </h1>

        <p className={s.sub}>
          En DulceManzanita cada pastel es una creación única.
          Elige sabores, coberturas y decoraciones — nosotros
          lo hacemos realidad con todo el amor.
        </p>

        <div className={s.actions}>
          <button className={s.ctaPrimary} onClick={onCta}>
            Armar mi pastel 🎂
          </button>
          <a
            className={s.ctaSecondary}
            href="https://wa.me/5491112345678"
            target="_blank"
            rel="noreferrer"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </div>

      {/* decorative cake illustration */}
      <div className={s.illustration} aria-hidden>
        <span className={s.cake}>🎂</span>
        <span className={s.sparkle1}>✦</span>
        <span className={s.sparkle2}>✦</span>
        <span className={s.sparkle3}>⭐</span>
      </div>
    </section>
  );
}
