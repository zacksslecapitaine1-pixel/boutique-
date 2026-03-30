import { ShoppingBag, Eye, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice, type Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="float-card overflow-hidden group">
      <Link to={`/produit/${product.id}`} className="block relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full shadow-lg">
            {product.badge}
          </span>
        )}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="inline-flex items-center gap-2 bg-card/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium shadow-lg">
              <Eye className="h-4 w-4" />
              Voir détails
            </span>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <span className="badge-category">{product.category}</span>
        <h3 className="font-semibold text-foreground mt-2 mb-1 leading-tight">{product.name}</h3>
        <p className="text-accent font-bold text-xl mb-3">{formatPrice(product.price)}</p>

        <button
          onClick={handleAdd}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all hover:shadow-md active:scale-[0.98] ${
            added
              ? "bg-[hsl(142,70%,40%)] text-primary-foreground"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" />
              Ajouté ✓
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" />
              Ajouter au panier
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
