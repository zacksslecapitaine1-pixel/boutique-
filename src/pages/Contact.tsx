import { MessageCircle, Phone, MapPin, Clock, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-3">Contactez-nous</h1>
          <p className="text-muted-foreground text-lg">Nous sommes là pour vous aider. N'hésitez pas !</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {[
            {
              icon: MessageCircle,
              title: "WhatsApp",
              desc: "Discutez avec nous en temps réel",
              action: "Envoyer un message",
              href: "https://wa.me/22898134756?text=Bonjour%20Mano%20Shop%2C%20je%20souhaite%20avoir%20des%20informations",
              color: "bg-whatsapp/10 text-whatsapp",
            },
            {
              icon: Phone,
              title: "Téléphone",
              desc: "+228 98 13 47 56",
              action: "Appeler maintenant",
              href: "tel:+22898134756",
              color: "bg-primary/10 text-primary",
            },
            {
              icon: MapPin,
              title: "Adresse",
              desc: "Lomé, Togo",
              action: "Voir sur la carte",
              href: "https://maps.google.com/?q=Lomé,Togo",
              color: "bg-accent/10 text-accent",
            },
            {
              icon: Clock,
              title: "Horaires",
              desc: "Lun - Sam : 8h - 20h",
              action: "Commander maintenant",
              href: "https://wa.me/22898134756",
              color: "bg-primary/10 text-primary",
            },
          ].map((item, i) => (
            <motion.a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="float-card p-6 flex items-start gap-4 group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.color}`}>
                <item.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-sm mb-2">{item.desc}</p>
                <span className="text-primary text-sm font-medium group-hover:underline">{item.action} →</span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Delivery info */}
        <motion.div
          className="float-card p-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-display font-bold mb-6">🛵 Livraison</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: "Zem Express", desc: "Livraison rapide par zémidjan à Lomé", time: "1-3h" },
              { title: "Coursier", desc: "Livraison par coursier pour les colis volumineux", time: "24h" },
              { title: "Intérieur du pays", desc: "Expédition vers toutes les villes du Togo", time: "2-5 jours" },
            ].map((d) => (
              <div key={d.title} className="p-4 rounded-xl bg-secondary">
                <h3 className="font-semibold mb-1">{d.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{d.desc}</p>
                <span className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-xs font-semibold rounded-full">⏱ {d.time}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Community */}
        <motion.div
          className="float-card overflow-hidden bg-gradient-to-br from-primary to-primary/80 p-10 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <Users className="h-12 w-12 text-primary-foreground/80 mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold text-primary-foreground mb-3">Rejoignez notre communauté WhatsApp</h2>
          <p className="text-primary-foreground/70 mb-6 max-w-md mx-auto">Promos exclusives, nouveautés et bons plans directement sur votre téléphone.</p>
          <Button variant="hero" size="lg" className="rounded-xl" asChild>
            <a href="https://chat.whatsapp.com/F1RogbDnzQd8PpXjvTZSs4" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              Rejoindre le groupe
            </a>
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
