import { MessageCircle } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export function FloatingWidgets() {
  const { settings } = useSite();
  const { contact } = settings;

  return (
    <a
      href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
        `Hi ${contact.brandName}! I'd like help planning my Goa trip.`
      )}`}
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp"
      aria-label={`Chat with ${contact.brandName} on WhatsApp`}
    >
      <MessageCircle size={18} color="#4ade80" />
      <span>Get In Touch</span>
    </a>
  );
}
