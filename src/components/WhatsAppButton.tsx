import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/221774390632"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-2"
      aria-label="WhatsApp"
    >
      <span className="hidden group-hover:block bg-white text-gray-800 text-sm font-medium px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap">
        Besoin d'aide ?
      </span>
      <div className="relative">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-30"
        />
        <div className="relative bg-[#25D366] text-white p-3.5 rounded-full shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
          <FaWhatsapp className="text-2xl" />
        </div>
      </div>
    </motion.a>
  );
}
