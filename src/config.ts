// TROCAR AQUI: número do WhatsApp com 55 + DDD + número, só dígitos. É o único lugar.
export const WHATSAPP = '5521991767182'

export const zap = (mensagem: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`
