import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, MessageCircle, Truck, MapPin, User, Clock, MapPinned } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const destinations = [
  { id: "lome", label: "Lomé", price: 1000 },
  { id: "kpalime", label: "Lomé → Kpalimé", price: 1000 },
  { id: "tsevie", label: "Lomé → Tsévié", price: 1000 },
  { id: "kara", label: "Lomé → Kara", price: 1500 },
  { id: "sokode", label: "Lomé → Sokodé", price: 1500 },
  { id: "dapaong", label: "Lomé → Dapaong", price: 1500 },
  { id: "pickup", label: "Retrait en boutique", price: 0 },
] as const;

type DestinationId = typeof destinations[number]["id"];

const Cart = () => {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice, totalItems } = useCart();
  const [destination, setDestination] = useState<DestinationId | null>(null);
  const [pseudo, setPseudo] = useState("");
  const [lieu, setLieu] = useState("");
  const [heure, setHeure] = useState("");

  const selectedDest = destinations.find((d) => d.id === destination);
  const deliveryPrice = selectedDest?.price ?? 0;
  const grandTotal = totalPrice + deliveryPrice;
  const isPickup = destination === "pickup";
  const isFormValid = destination !== null && pseudo.trim().length > 0 && (isPickup || (lieu.trim().length > 0 && heure.trim().length > 0));

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/boutique" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 text-sm font-medium">
            <ArrowLeft className="h-4 w-4" />
            Continuer vos achats
          </Link>

          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Mon Panier</h1>
          <p className="text-muted-foreground mb-10">{totalItems} article{totalItems > 1 ? "s" : ""}</p>
        </motion.div>

        {items.length === 0 ? (
          <motion.div
            className="float-card p-16 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Votre panier est vide</h2>
            <p className="text-muted-foreground mb-6">Parcourez notre boutique pour trouver des produits.</p>
            <Button asChild className="rounded-xl">
              <Link to="/boutique">Explorer la boutique</Link>
            </Button>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, i) => (
                <motion.div
                  key={item.product.id}
                  className="float-card p-4 flex gap-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link to={`/produit/${item.product.id}`}>
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-24 h-24 object-cover rounded-xl"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/produit/${item.product.id}`} className="font-semibold hover:text-primary transition-colors">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">{formatPrice(item.product.price)} / unité</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-0 bg-secondary rounded-xl overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-9 h-9 flex items-center justify-center hover:bg-border transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-10 h-9 flex items-center justify-center font-semibold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center hover:bg-border transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-accent">{formatPrice(item.product.price * item.quantity)}</span>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              <button
                onClick={clearCart}
                className="text-sm text-muted-foreground hover:text-destructive transition-colors"
              >
                Vider le panier
              </button>
            </div>

            {/* Summary + Delivery + Form */}
            <div className="space-y-6">
              <div className="float-card p-6 sticky top-24 space-y-6">
                <div>
                  <h2 className="font-display text-xl font-bold mb-4">Récapitulatif</h2>
                  <div className="space-y-2">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground truncate mr-2">{item.product.name} ×{item.quantity}</span>
                        <span className="font-medium whitespace-nowrap">{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery selection */}
                <div>
                  <h3 className="font-display font-bold mb-3 flex items-center gap-2 text-sm">
                    <Truck className="h-4 w-4 text-primary" />
                    Mode de livraison
                  </h3>
                  <div className="space-y-2">
                    {destinations.map((dest) => {
                      const isActive = destination === dest.id;
                      return (
                        <button
                          key={dest.id}
                          onClick={() => setDestination(dest.id)}
                          className={`w-full flex items-center justify-between p-3 rounded-xl border-2 text-left text-sm transition-all ${
                            isActive
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/30"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {dest.id === "pickup" ? <MapPin className="h-4 w-4 text-muted-foreground shrink-0" /> : <Truck className="h-4 w-4 text-muted-foreground shrink-0" />}
                            <span className="font-medium">{dest.label}</span>
                          </div>
                          <span className={`font-bold ${dest.price === 0 ? "text-[hsl(142,70%,40%)]" : "text-accent"}`}>
                            {dest.price === 0 ? "Gratuit" : formatPrice(dest.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Customer info */}
                {destination !== null && (
                  <motion.div
                    className="space-y-3"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                  >
                    <h3 className="font-display font-bold text-sm flex items-center gap-2">
                      <User className="h-4 w-4 text-primary" />
                      Vos informations
                    </h3>
                    <div className="space-y-2">
                      <Label htmlFor="pseudo" className="text-xs text-muted-foreground">Pseudo / Nom</Label>
                      <Input id="pseudo" placeholder="Ex: Kofi, Ama..." value={pseudo} onChange={(e) => setPseudo(e.target.value)} maxLength={50} className="rounded-xl h-9 text-sm" />
                    </div>
                    {!isPickup && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="lieu" className="text-xs text-muted-foreground flex items-center gap-1">
                            <MapPinned className="h-3 w-3" /> Lieu de livraison
                          </Label>
                          <Input id="lieu" placeholder="Ex: Agbalépédogan..." value={lieu} onChange={(e) => setLieu(e.target.value)} maxLength={100} className="rounded-xl h-9 text-sm" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="heure" className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" /> Heure souhaitée
                          </Label>
                          <Input id="heure" placeholder="Ex: 14h, Ce soir..." value={heure} onChange={(e) => setHeure(e.target.value)} maxLength={50} className="rounded-xl h-9 text-sm" />
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {/* Totals */}
                <div className="space-y-2 pt-2 border-t">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Sous-total</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  {selectedDest && (
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Livraison ({selectedDest.label})</span>
                      <span className={selectedDest.price === 0 ? "text-[hsl(142,70%,40%)] font-medium" : ""}>
                        {selectedDest.price === 0 ? "Gratuit" : formatPrice(selectedDest.price)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-accent">{formatPrice(grandTotal)}</span>
                  </div>
                </div>

                {/* WhatsApp button */}
                <Button
                  variant="whatsapp"
                  size="lg"
                  className="w-full rounded-xl text-base"
                  disabled={!isFormValid}
                  asChild={isFormValid}
                >
                  {isFormValid ? (
                    <a
                      href={`https://wa.me/22898134756?text=${encodeURIComponent(
                        `Bonjour Mano Shop, je souhaite commander :\n\n${items
                          .map((i) => `• ${i.product.name} x${i.quantity} — ${formatPrice(i.product.price * i.quantity)}`)
                          .join("\n")}\n\n🚚 ${selectedDest!.label}${selectedDest!.price > 0 ? ` (${formatPrice(selectedDest!.price)})` : " (Gratuit)"}\n👤 Pseudo: ${pseudo.trim()}${!isPickup ? `\n📍 Lieu: ${lieu.trim()}\n🕐 Heure: ${heure.trim()}` : ""}\n\n📦 Total: ${formatPrice(grandTotal)}\n\nMerci de confirmer la disponibilité.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5" />
                      Commander via WhatsApp
                    </a>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <MessageCircle className="h-5 w-5" />
                      {destination === null ? "Choisissez une livraison" : "Remplissez le formulaire"}
                    </span>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Commande confirmée via WhatsApp
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
