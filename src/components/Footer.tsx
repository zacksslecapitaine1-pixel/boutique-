import { Link } from "react-router-dom";
import logo from "@/assets/logo.jpeg";
import { categoryLabels, type Category } from "@/data/products";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Mano Shop" className="h-10 w-10 rounded-xl object-cover" />
              <span className="text-xl font-bold font-display">
                Mano <span className="text-accent">Shop</span>
              </span>
            </div>
            <p className="text-background/50 text-sm leading-relaxed">
              Votre boutique en ligne de confiance au Togo. Qualité, rapidité et satisfaction garantie.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-background/70">Catégories</h4>
            <ul className="space-y-2.5">
              {Object.entries(categoryLabels).map(([key, label]) => (
                <li key={key}>
                  <Link
                    to={`/boutique?cat=${key}`}
                    className="text-background/50 text-sm hover:text-background transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-background/70">Navigation</h4>
            <ul className="space-y-2.5">
              <li><Link to="/" className="text-background/50 text-sm hover:text-background transition-colors">Accueil</Link></li>
              <li><Link to="/boutique" className="text-background/50 text-sm hover:text-background transition-colors">Boutique</Link></li>
              <li><Link to="/contact" className="text-background/50 text-sm hover:text-background transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-background/70">Contact</h4>
            <ul className="space-y-2.5 text-background/50 text-sm">
              <li>📞 +228 98 13 47 56</li>
              <li>📍 Lomé, Togo</li>
              <li>🛵 Livraison par Zem & coursiers</li>
              <li>
                <a href="https://www.tiktok.com/@manoshop228" target="_blank" rel="noopener noreferrer" className="hover:text-background transition-colors">
                  🎵 TikTok @manoshop228
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-background/30 text-xs">© 2026 Mano Shop. Tous droits réservés.</p>
          <a
            href="https://chat.whatsapp.com/F1RogbDnzQd8PpXjvTZSs4"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-accent hover:text-accent/80 font-medium transition-colors"
          >
            Rejoindre notre communauté WhatsApp →
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
