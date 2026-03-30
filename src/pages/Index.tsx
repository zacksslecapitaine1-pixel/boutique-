import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag, Truck, MessageCircle, Star, Users } from "lucide-react";
import { motion } from "framer-motion";
import { products, formatPrice, categoryImages, categoryLabels, type Category } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import heroBanner from "@/assets/hero-banner.jpeg";
import { Button } from "@/components/ui/button";

const features = [
  { icon: ShoppingBag, title: "Produits Authentiques", desc: "Qualité vérifiée et garantie" },
  { icon: Truck, title: "Livraison Rapide", desc: "Par Zem et coursiers à Lomé" },
  { icon: MessageCircle, title: "Commande Facile", desc: "Directement via WhatsApp" },
  { icon: Star, title: "Satisfaction Garantie", desc: "Retour possible sous 48h" },
];

const Index = () => {
  const featuredProducts = products.filter((p) => p.badge).slice(0, 4);
  const categories = Object.entries(categoryLabels) as [Category, string][];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/30" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-semibold mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              🇹🇬 La boutique N°1 au Togo
            </motion.span>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-background leading-[1.1] mb-6">
              Shopping <br />
              <span className="gradient-text">sans limites</span>
            </h1>

            <p className="text-lg md:text-xl text-background/70 mb-10 max-w-lg leading-relaxed">
              Maison, Mode, Beauté — tous vos produits préférés en un seul endroit. Commandez en 2 clics via WhatsApp.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" className="rounded-xl px-8" asChild>
                <Link to="/boutique">
                  <ShoppingBag className="h-5 w-5" />
                  Explorer la boutique
                </Link>
              </Button>
              <Button variant="whatsapp" size="lg" className="rounded-xl px-8" asChild>
                <a
                  href="https://wa.me/22898134756?text=Bonjour%20Mano%20Shop%2C%20je%20souhaite%20avoir%20des%20informations"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Nous contacter
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Floating stats */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {[
            { value: "500+", label: "Clients satisfaits" },
            { value: "200+", label: "Produits" },
            { value: "24h", label: "Livraison" },
          ].map((stat) => (
            <div key={stat.label} className="glass-card rounded-2xl px-6 py-4 text-center">
              <p className="text-2xl font-bold text-background">{stat.value}</p>
              <p className="text-xs text-background/60">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-secondary transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-3">
                  <feat.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-sm">{feat.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="badge-category mb-2 inline-block">Catégories</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">Nos rayons</h2>
            </div>
            <Link to="/boutique" className="hidden md:flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
              Tout voir <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {categories.map(([key, label], i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/boutique?cat=${key}`}
                  className="float-card block overflow-hidden group"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={categoryImages[key]}
                      alt={label}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                    <h3 className="absolute bottom-4 left-4 text-lg font-display font-bold text-background">{label}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="badge-category mb-2 inline-block">Sélection</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">Produits populaires</h2>
            </div>
            <Link to="/boutique" className="hidden md:flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
              Voir tout <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="badge-category mb-2 inline-block">Communauté</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">Rejoignez notre communauté</h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
              Restez connecté avec Mano Shop — promos exclusives, nouveautés et découvertes produits.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* WhatsApp Community */}
            <motion.a
              href="https://chat.whatsapp.com/F1RogbDnzQd8PpXjvTZSs4"
              target="_blank"
              rel="noopener noreferrer"
              className="float-card group relative overflow-hidden p-8 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-whatsapp/5 to-whatsapp/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-whatsapp/10 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="h-10 w-10 text-whatsapp" />
                </div>
                <h3 className="text-xl font-display font-bold mb-2">Groupe WhatsApp</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Rejoignez +500 membres • Bons plans, nouveautés et commandes prioritaires
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-whatsapp text-whatsapp-foreground font-semibold text-sm shadow-lg group-hover:shadow-xl transition-all">
                  <Users className="h-4 w-4" />
                  Rejoindre le groupe
                </span>
              </div>
            </motion.a>

            {/* TikTok */}
            <motion.a
              href="https://www.tiktok.com/@manoshop.228?_r=1&_t=ZN-948eRigAxZW"
              target="_blank"
              rel="noopener noreferrer"
              className="float-card group relative overflow-hidden p-8 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-10 w-10 text-accent" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.51a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.72a8.2 8.2 0 0 0 4.76 1.52V6.79a4.84 4.84 0 0 1-1-.1z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-display font-bold mb-2">TikTok @manoshop.228</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Découvrez nos produits en action • Unboxing, démos et tendances
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold text-sm shadow-lg group-hover:shadow-xl transition-all">
                  <Star className="h-4 w-4" />
                  Suivre sur TikTok
                </span>
              </div>
            </motion.a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
