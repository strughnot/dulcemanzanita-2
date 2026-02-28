export const fmt   = (n: number) => `$${n.toLocaleString('es-AR')}`;
export const fmtPlus = (n: number) => n > 0 ? `+${fmt(n)}` : 'incluido';
