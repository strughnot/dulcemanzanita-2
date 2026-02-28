import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { FullCatalog } from '../catalog/catalog.data';

@Injectable()
export class WhatsappService {
  private readonly logger      = new Logger(WhatsappService.name);
  private readonly phoneNumber: string;
  private readonly apiUrl:      string;
  private readonly apiToken:    string;

  constructor(private readonly config: ConfigService) {
    this.phoneNumber = this.config.get<string>('app.whatsapp.phoneNumber');
    this.apiUrl      = this.config.get<string>('app.whatsapp.apiUrl');
    this.apiToken    = this.config.get<string>('app.whatsapp.apiToken');
  }

  // ── Build message text ────────────────────────────────────────────────────

  buildOrderMessage(order: any, catalog: FullCatalog, verifiedTotal: number): string {
    const lines: string[] = [];
    lines.push('🍰 *Nuevo pedido — DulceManzanita*\n');

    if (order.customerName)  lines.push(`👤 Cliente: ${order.customerName}`);
    if (order.customerPhone) lines.push(`📱 Teléfono: ${order.customerPhone}`);
    if (order.customerName || order.customerPhone) lines.push('');

    order.items.forEach((item: any, i: number) => {
      const size   = catalog.sizes.find((s) => s.id === item.size);
      const flavor = catalog.flavors.find((f) => f.id === item.flavor);
      const frost  = catalog.frostings.find((f) => f.id === item.frosting);
      const tops   = item.toppings
        .map((tid: string) => catalog.toppings.find((t) => t.id === tid)?.label)
        .filter(Boolean);
      const msg    = catalog.messages.find((m) => m.id === item.message);

      lines.push(`*🎂 Pastel ${i + 1}*`);
      lines.push(`• Tamaño: ${size?.label} (${size?.description})`);
      lines.push(`• Sabor: ${flavor?.label}`);
      lines.push(`• Cobertura: ${frost?.label}`);
      if (tops.length) lines.push(`• Decoraciones: ${tops.join(', ')}`);
      if (item.message !== 'none') {
        let msgLine = `• Mensaje: ${msg?.label}`;
        if (item.message === 'custom' && item.customMessage)
          msgLine += ` — "${item.customMessage}"`;
        lines.push(msgLine);
      }
      if (item.notes) lines.push(`• Notas: ${item.notes}`);
      lines.push('');
    });

    lines.push(`💜 *Total: $${verifiedTotal.toLocaleString('es-AR')}*`);
    lines.push('');
    lines.push('¡Hola! Me gustaría confirmar mi pedido 🙏 ¿Cuándo estaría listo?');

    return lines.join('\n');
  }

  // ── Generate wa.me link ───────────────────────────────────────────────────

  generateLink(messageText: string): string {
    return `https://wa.me/${this.phoneNumber}?text=${encodeURIComponent(messageText)}`;
  }

  // ── Optional: WhatsApp Business Cloud API ─────────────────────────────────

  async sendViaCloudApi(to: string, messageText: string): Promise<boolean> {
    if (!this.apiUrl || !this.apiToken) {
      this.logger.warn('Cloud API no configurada, usando link wa.me/');
      return false;
    }
    try {
      await axios.post(
        this.apiUrl,
        {
          messaging_product: 'whatsapp',
          to,
          type: 'text',
          text: { body: messageText },
        },
        { headers: { Authorization: `Bearer ${this.apiToken}`, 'Content-Type': 'application/json' } },
      );
      this.logger.log(`Mensaje enviado vía Cloud API → ${to}`);
      return true;
    } catch (err) {
      this.logger.error('Error al enviar por Cloud API', err?.message);
      return false;
    }
  }
}
