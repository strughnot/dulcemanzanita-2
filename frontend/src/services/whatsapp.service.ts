const WA_PHONE = import.meta.env.VITE_WHATSAPP_PHONE ?? '56983304985';

export const openWhatsAppLink = (link: string): void => {
  window.open(link, '_blank', 'noopener,noreferrer');
};

export const getDirectWhatsAppLink = (message?: string): string => {
  const base = `https://wa.me/${WA_PHONE}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};
