import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFacebook, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { HiLocationMarker, HiPhone, HiMail } from "react-icons/hi";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/cycles", label: "Cycles" },
  { to: "/resultats", label: "Résultats" },
  { to: "/galerie", label: "Galerie" },
  { to: "/inscriptions", label: "Inscriptions" },
  { to: "/actualites", label: "Actualités" },
  { to: "/contact", label: "Contact" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-2"
        >
          <motion.div variants={fadeInUp}>
            <Link to="/" className="flex items-center gap-2 mb-2 group">
              <img
                src="/assets/logo-abw.png"
                alt="Daroul Khourane Karim"
                className="h-8 w-auto"
              />
              <span className="text-sm font-bold text-white leading-tight">
                Daroul Khourane Karim<br />Aminatou Bintou Wahabine
              </span>
            </Link>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h3 className="text-xs font-bold mb-1 text-gold">Liens</h3>
            <ul className="space-y-0.5">
              {links.slice(0, 4).map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-white/50 hover:text-gold transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h3 className="text-xs font-bold mb-1 text-gold">Contact</h3>
            <ul className="space-y-0.5">
              <li className="text-white/50 text-sm">Dakar, Sénégal</li>
              <li><a href="tel:+221774390632" className="text-white/50 hover:text-gold text-sm">77 439 06 32</a></li>
              <li><a href="tel:+221775223432" className="text-white/50 hover:text-gold text-sm">77 522 34 32</a></li>
              <li><a href="mailto:aminatoubw123@gmail.com" className="text-white/50 hover:text-gold text-sm">aminatoubw123@gmail.com</a></li>
            </ul>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h3 className="text-xs font-bold mb-1 text-gold">Horaires</h3>
            <ul className="space-y-0.5 text-white/50 text-sm">
              <li className="flex justify-between"><span>Lun-Ven</span><span>8h-17h</span></li>
              <li className="flex justify-between"><span>Sam</span><span>8h-12h</span></li>
              <li className="flex justify-between text-white/30"><span>Dim</span><span>Fermé</span></li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 flex items-center justify-between">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Daroul Khourane Karim Aminatou Bintou Wahabine
          </p>
          <div className="flex items-center gap-2">
            <FaFacebook className="text-white/40 text-sm hover:text-gold cursor-pointer" />
            <FaYoutube className="text-white/40 text-sm hover:text-gold cursor-pointer" />
            <FaWhatsapp className="text-white/40 text-sm hover:text-gold cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
