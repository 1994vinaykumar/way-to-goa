import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/catalog';

export function FloatingWidgets() {
  return (
    <a
      href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
        `Hi ${BRAND.name}! I'd like help planning my Goa activities.`
      )}`}
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp"
      aria-label="Chat with Way To Goa on WhatsApp"
    >
      <MessageCircle size={18} color="#4ade80" />
      <span>Get In Touch</span>
    </a>
  );
}
