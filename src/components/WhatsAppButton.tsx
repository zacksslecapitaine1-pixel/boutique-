import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/22898134756?text=Bonjour%20Mano%20Shop%2C%20je%20souhaite%20avoir%20des%20informations%20sur%20un%20produit"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-whatsapp text-whatsapp-foreground px-5 py-3.5 rounded-full shadow-2xl hover:scale-105 transition-transform animate-pulse-whatsapp font-semibold"
      aria-label="Contacter via WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden sm:inline text-sm">Discuter</span>
    </a>
  );
};

export default WhatsAppButton;
 