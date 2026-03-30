import { useState } from "react";
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag, Truck, MapPin } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";
import { Button } from "@/components/ui/button";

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

const CartDrawer = () => {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, clearCart, totalPrice, totalItems } = useCart();
  const [destination, setDestination] = useState<DestinationId | null>(null);

  if (!isCartOpen) return null;

  const selectedDest = destinations.find((d) => d.id === destination);
  const deliveryPrice = selectedDest?.price ?? 0;
  const grandTotal = totalPrice + deliveryPrice;

  const whatsappMessage = items.length > 0
    ? `Bonjour Mano Shop, je souhaite commander :\n${items
        .map((i) => `• ${i.product.name} x${i.quantity} — ${formatPrice(i.product.price * i.quantity)}`)
        .join("\n")}\n\n🚚 ${selectedDest ? selectedDest.label : "Non choisi"}${selectedDest && selectedDest.price > 0 ? ` (${formatPrice(selectedDest.price)})` : selectedDest ? " (Gratuit)" : ""}\n\n📦 Total: ${formatPrice(grandTotal)}`
    : "Bonjour Mano Shop, je souhaite avoir des informations.";

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-foreground/30 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md animate-slide-in-right">
        <div className="h-full bg-card flex flex-col shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold">Mon Panier</h2>
                <p className="text-xs text-muted-foreground">{totalItems} article{totalItems > 1 ? "s" : ""}</p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl hover:bg-secondary transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="h-10 w-10 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground font-medium">Votre panier est vide</p>
                <p className="text-sm text-muted-foreground mt-1">Explorez notre boutique !</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="flex gap-4 p-3 rounded-2xl bg-secondary/50">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-xl"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">{item.product.name}</h3>
                    <p className="text-accent font-bold text-sm mt-0.5">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-lg bg-card border flex items-center justify-center hover:bg-secondary transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-lg bg-card border flex items-center justify-center hover:bg-secondary transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="ml-auto w-7 h-7 rounded-lg flex items-center justify-center text-destructive hover:bg-destructive/10 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t p-5 space-y-4 overflow-y-auto max-h-[60vh]">
              {/* Delivery options */}
              <div>
                <h3 className="font-display font-bold text-sm mb-2 flex items-center gap-2">
                  <Truck className="h-4 w-4 text-primary" />
                  Mode de livraison
                </h3>
                <div className="space-y-1.5">
                  {destinations.map((dest) => {
                    const isActive = destination === dest.id;
                    return (
                      <button
                        key={dest.id}
                        onClick={() => setDestination(dest.id)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl border-2 text-left text-xs transition-all ${
                          isActive
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/30"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {dest.id === "pickup" ? <MapPin className="h-3.5 w-3.5 text-muted-foreground shrink-0" /> : <Truck className="h-3.5 w-3.5 text-muted-foreground shrink-0" />}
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

              {/* Totals */}
              <div className="space-y-2 pt-2 border-t">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Sous-total</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                {selectedDest && (
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Livraison</span>
                    <span className={selectedDest.price === 0 ? "text-[hsl(142,70%,40%)] font-medium" : ""}>
                      {selectedDest.price === 0 ? "Gratuit" : formatPrice(selectedDest.price)}
                    </span>
                  </div>
                )}
                <div className="h-px bg-border" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-accent">{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <Button
                variant="whatsapp"
                size="lg"
                className="w-full text-base"
                disabled={!destination}
                asChild={!!destination}
              >
                {destination ? (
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
                    Choisissez une livraison
                  </span>
                )}
              </Button>

              <button
                onClick={clearCart}
                className="w-full text-center text-sm text-muted-foreground hover:text-destructive transition-colors"
              >
                Vider le panier
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
