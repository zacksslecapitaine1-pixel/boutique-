import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ArrowLeft, Zap, Truck, MapPin, MessageCircle, User, Clock, MapPinned } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type DeliveryOption = "express" | "normal" | "pickup";

const deliveryOptions: {
  id: DeliveryOption;
  label: string;
  desc: string;
  price: number;
  icon: typeof Zap;
  delay: string;
  emoji: string;
}[] = [
  { id: "express", label: "Livraison Express", desc: "Livré en 2-4h dans Lomé", price: 2000, icon: Zap, delay: "2-4h", emoji: "🚀" },
  { id: "normal", label: "Livraison Normale", desc: "Livré en 24-48h", price: 1000, icon: Truck, delay: "24-48h", emoji: "🚚" },
  { id: "pickup", label: "Retrait en boutique", desc: "Venez chercher votre commande", price: 0, icon: MapPin, delay: "Dispo 1h", emoji: "🏪" },
];

const Checkout = () => {
  const { items, totalPrice, totalItems } = useCart();
  const [delivery, setDelivery] = useState<DeliveryOption>("normal");
  const [pseudo, setPseudo] = useState("");
  const [lieu, setLieu] = useState("");
  const [heure, setHeure] = useState("");

  if (items.length === 0) {
    return <Navigate to="/panier" replace />;
  }

  const selectedDelivery = deliveryOptions.find((d) => d.id === delivery)!;
  const grandTotal = totalPrice + selectedDelivery.price;
  const isFormValid = pseudo.trim().length > 0 && (delivery === "pickup" || (lieu.trim().length > 0 && heure.trim().length > 0));

  const whatsappMessage = `Bonjour Mano Shop, je souhaite commander :\n\n${items
    .map((i) => `• ${i.product.name} x${i.quantity} — ${formatPrice(i.product.price * i.quantity)}`)
    .join("\n")}\n\n${selectedDelivery.emoji} ${selectedDelivery.label} (${selectedDelivery.delay})\nFrais de livraison: ${selectedDelivery.price > 0 ? formatPrice(selectedDelivery.price) : "Gratuit"}\n\n👤 Pseudo: ${pseudo.trim()}${delivery !== "pickup" ? `\n📍 Lieu: ${lieu.trim()}\n🕐 Heure souhaitée: ${heure.trim()}` : ""}\n\n📦 Total: ${formatPrice(grandTotal)}\n\nMerci de me confirmer la disponibilité.`;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/panier" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 text-sm font-medium">
            <ArrowLeft className="h-4 w-4" />
            Retour au panier
          </Link>

          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Finaliser la commande</h1>
          <p className="text-muted-foreground mb-10">{totalItems} article{totalItems > 1 ? "s" : ""} • {formatPrice(totalPrice)}</p>
        </motion.div>

        <div className="space-y-8">
          {/* Delivery Options */}
          <motion.div
            className="float-card p-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="font-display text-lg font-bold mb-4 flex items-center gap-2">
              <Truck className="h-5 w-5 text-primary" />
              Mode de livraison
            </h2>
            <div className="space-y-3">
              {deliveryOptions.map((opt) => {
                const Icon = opt.icon;
                const isActive = delivery === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setDelivery(opt.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-300 text-left ${
                      isActive
                        ? "border-primary bg-primary/5 shadow-md"
                        : "border-border hover:border-primary/30 hover:bg-secondary/50"
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                    }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm">{opt.label}</span>
                        <span className={`text-sm font-bold ${opt.price === 0 ? "text-whatsapp" : "text-accent"}`}>
                          {opt.price === 0 ? "Gratuit" : formatPrice(opt.price)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-0.5">
                        <span className="text-xs text-muted-foreground">{opt.desc}</span>
                        <span className="text-xs text-muted-foreground">{opt.delay}</span>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                      isActive ? "border-primary" : "border-muted-foreground/30"
                    }`}>
                      {isActive && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Customer Info */}
          <motion.div
            className="float-card p-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-display text-lg font-bold mb-4 flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Vos informations
            </h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pseudo" className="flex items-center gap-2 text-sm font-medium">
                  <User className="h-4 w-4 text-muted-foreground" />
                  Votre pseudo / nom
                </Label>
                <Input
                  id="pseudo"
                  placeholder="Ex: Kofi, Ama..."
                  value={pseudo}
                  onChange={(e) => setPseudo(e.target.value)}
                  maxLength={50}
                  className="rounded-xl"
                />
              </div>

              {delivery !== "pickup" && (
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="space-y-2">
                    <Label htmlFor="lieu" className="flex items-center gap-2 text-sm font-medium">
                      <MapPinned className="h-4 w-4 text-muted-foreground" />
                      Lieu de livraison
                    </Label>
                    <Input
                      id="lieu"
                      placeholder="Ex: Agbalépédogan, Bè Klikamé..."
                      value={lieu}
                      onChange={(e) => setLieu(e.target.value)}
                      maxLength={100}
                      className="rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="heure" className="flex items-center gap-2 text-sm font-medium">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      Heure de livraison souhaitée
                    </Label>
                    <Input
                      id="heure"
                      placeholder="Ex: 14h, Ce soir à 18h..."
                      value={heure}
                      onChange={(e) => setHeure(e.target.value)}
                      maxLength={50}
                      className="rounded-xl"
                    />
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Summary + WhatsApp */}
          <motion.div
            className="float-card p-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="font-display text-lg font-bold mb-4">Récapitulatif</h2>
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground truncate mr-2">{item.product.name} ×{item.quantity}</span>
                  <span className="font-medium whitespace-nowrap">{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              ))}
              <div className="h-px bg-border" />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Sous-total</span>
                <span className="font-medium">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Livraison ({selectedDelivery.label})</span>
                <span className={`font-medium ${selectedDelivery.price === 0 ? "text-whatsapp" : ""}`}>
                  {selectedDelivery.price === 0 ? "Gratuit" : formatPrice(selectedDelivery.price)}
                </span>
              </div>
              <div className="h-px bg-border" />
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-accent">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <Button
              variant="whatsapp"
              size="lg"
              className="w-full rounded-xl text-base"
              disabled={!isFormValid}
              asChild={isFormValid}
            >
              {isFormValid ? (
                <a
                  href={`https://wa.me/22898134756?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Commander via WhatsApp
                </a>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Remplissez le formulaire
                </span>
              )}
            </Button>

            <p className="text-xs text-center text-muted-foreground mt-3">
              La commande sera confirmée via WhatsApp
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
