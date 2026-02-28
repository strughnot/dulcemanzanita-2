import s from './PickCard.module.css';

interface Props {
  active:    boolean;
  onClick:   () => void;
  emoji?:    string;
  colorDot?: string;
  name:      string;
  desc?:     string;
  price?:    string;
}

export default function PickCard({ active, onClick, emoji, colorDot, name, desc, price }: Props) {
  return (
    <button
      role="radio"
      aria-checked={active}
      className={`${s.card} ${active ? s.active : ''}`}
      onClick={onClick}
    >
      {active && <span className={s.check} aria-hidden>✓</span>}
      {emoji    && <div className={s.emoji}>{emoji}</div>}
      {colorDot && <div className={s.dot} style={{ background: colorDot }} aria-hidden />}
      <span className={s.name}>{name}</span>
      {desc  && <span className={s.desc}>{desc}</span>}
      {price && <span className={s.price}>{price}</span>}
    </button>
  );
}
