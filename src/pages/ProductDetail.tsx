import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag, MessageCircle, Minus, Plus, Truck, Shield, RotateCcw } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { products, formatPrice, categoryLabels } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Produit non trouvé</h1>
          <Link to="/boutique" className="text-primary font-medium">Retour à la boutique</Link>
        </div>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const whatsappMsg = `Bonjour Mano Shop, je souhaite commander :\n- ${product.name} x${quantity} = ${formatPrice(product.price * quantity)}`;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <Link to="/boutique" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 text-sm font-medium">
          <ArrowLeft className="h-4 w-4" />
          Retour à la boutique
        </Link>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Image */}
          <motion.div
            className="float-card overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="aspect-square relative">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              {product.badge && (
                <span className="absolute top-4 left-4 px-4 py-1.5 bg-accent text-accent-foreground text-sm font-bold rounded-full shadow-lg">
                  {product.badge}
                </span>
              )}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="badge-category mb-3">{categoryLabels[product.category]}</span>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">{product.name}</h1>
            <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>

            <p className="text-4xl font-bold text-accent mb-8">{formatPrice(product.price)}</p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-muted-foreground">Quantité</span>
              <div className="flex items-center gap-0 bg-secondary rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-11 h-11 flex items-center justify-center hover:bg-border transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-14 h-11 flex items-center justify-center font-semibold text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-11 h-11 flex items-center justify-center hover:bg-border transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <span className="text-sm text-muted-foreground">
                Total: <span className="font-bold text-foreground">{formatPrice(product.price * quantity)}</span>
              </span>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Button
                onClick={handleAddToCart}
                className="flex-1 rounded-xl py-6 text-base font-semibold"
                size="lg"
              >
                <ShoppingBag className="h-5 w-5" />
                Ajouter au panier
              </Button>
              <Button variant="whatsapp" size="lg" className="flex-1 rounded-xl py-6 text-base" asChild>
                <a
                  href={`https://wa.me/22898134756?text=${encodeURIComponent(whatsappMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Commander direct
                </a>
              </Button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, label: "Livraison rapide" },
                { icon: Shield, label: "Produit garanti" },
                { icon: RotateCcw, label: "Retour 48h" },
              ].map((g) => (
                <div key={g.label} className="flex flex-col items-center p-3 rounded-xl bg-secondary text-center">
                  <g.icon className="h-5 w-5 text-primary mb-1" />
                  <span className="text-xs font-medium text-muted-foreground">{g.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-display font-bold mb-8">Produits similaires</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
