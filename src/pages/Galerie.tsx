import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose, IoChevronBack, IoChevronForward } from "react-icons/io5";
import { BsImages } from "react-icons/bs";

const categories = [
  { key: "toutes", label: "Toutes" },
  { key: "classes", label: "Classes" },
  { key: "activites", label: "Activités" },
  { key: "sorties", label: "Sorties pédagogiques" },
  { key: "diplomes", label: "Remises de diplômes" },
  { key: "cours", label: "Cours de Coran" },
];

interface GalleryItem {
  id: number;
  category: string;
  title: string;
  image: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, category: "classes", title: "Salle de classe", image: "/assets/image-1.jpeg" },
  { id: 2, category: "classes", title: "Bibliothèque", image: "/assets/image-2.jpeg" },
  { id: 3, category: "classes", title: "Laboratoire", image: "/assets/image-3.jpeg" },
  { id: 4, category: "activites", title: "Activité sportive", image: "/assets/image-4.jpeg" },
  { id: 5, category: "activites", title: "Atelier peinture", image: "/assets/image-5.jpeg" },
  { id: 6, category: "activites", title: "Sortie jardin", image: "/assets/image-6.jpeg" },
  { id: 7, category: "sorties", title: "Musée des sciences", image: "/assets/image-7.jpeg" },
  { id: 8, category: "sorties", title: "Parc zoologique", image: "/assets/image-8.jpeg" },
  { id: 9, category: "sorties", title: "Plage pédagogique", image: "/assets/image-9.jpeg" },
  { id: 10, category: "diplomes", title: "Cérémonie 2024", image: "/assets/image-10.jpeg" },
  { id: 11, category: "diplomes", title: "Remise des prix", image: "/assets/image-11.jpeg" },
  { id: 12, category: "cours", title: "Récitation du Coran", image: "/assets/image-12.jpeg" },
  { id: 13, category: "classes", title: "Classe", image: "/assets/image-13.jpeg" },
  { id: 14, category: "activites", title: "Activité", image: "/assets/image-14.jpeg" },
  { id: 15, category: "activites", title: "Activité", image: "/assets/image-15.jpeg" },
  { id: 16, category: "sorties", title: "Sortie", image: "/assets/image-16.jpeg" },
  { id: 17, category: "diplomes", title: "Cérémonie", image: "/assets/image-17.jpeg" },
  { id: 18, category: "cours", title: "Cours de Coran", image: "/assets/image-18.jpeg" },
  { id: 19, category: "cours", title: "Cours de Coran", image: "/assets/image-19.jpeg" },
];

export default function Galerie() {
  const [activeCategory, setActiveCategory] = useState("toutes");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "toutes") return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const lightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = () => {
    if (lightboxIndex !== null && lightboxIndex < filteredItems.length - 1) {
      setLightboxIndex(lightboxIndex + 1);
    }
  };

  const goPrev = () => {
    if (lightboxIndex !== null && lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1);
    }
  };

  return (
    <>
      <Helmet>
        <title>Galerie - Daroul Khourane Karim</title>
        <meta name="description" content="Découvrez notre galerie photos : classes, activités, sorties et événements de Daroul Khourane Karim." />
      </Helmet>

      <section className="pt-28 pb-16 px-4 bg-light min-h-screen">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <BsImages className="text-5xl mx-auto mb-4 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold text-primary-dark mb-3">
              Notre Galerie
            </h1>
            <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
            <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
              Découvrez en images la vie de notre établissement
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.key
                    ? "bg-primary text-white shadow-lg shadow-primary/30 scale-105"
                    : "bg-white text-gray-600 hover:bg-primary/10 hover:text-primary border border-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="break-inside-avoid cursor-pointer group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                  onClick={() => openLightbox(index)}
                >
                  <div className="h-56 relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 bg-black/50 text-white text-xs px-3 py-1 rounded-full capitalize">
                      {item.category}
                    </span>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                      <span className="text-white font-semibold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0 transform">
                        {item.title}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredItems.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-gray-500 py-16 text-lg"
            >
              Aucune image dans cette catégorie pour le moment.
            </motion.p>
          )}
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-3xl w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 text-white hover:text-gold transition-colors z-10"
              >
                <IoClose size={32} />
              </button>

              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <div className="h-96 relative">
                  <img
                    src={lightboxItem.image}
                    alt={lightboxItem.title}
                    className="w-full h-full object-contain bg-black/60"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                    <span className="text-white text-sm bg-black/40 px-3 py-1 rounded-full capitalize">
                      {lightboxItem.category}
                    </span>
                    <span className="text-white text-sm bg-black/40 px-3 py-1 rounded-full">
                      {lightboxIndex! + 1} / {filteredItems.length}
                    </span>
                  </div>
                </div>
              </div>

              <h3 className="text-white text-xl font-semibold mt-4 text-center">
                {lightboxItem.title}
              </h3>

              {lightboxIndex! > 0 && (
                <button
                  onClick={goPrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-gold transition-colors bg-black/30 hover:bg-black/50 rounded-full p-2"
                >
                  <IoChevronBack size={28} />
                </button>
              )}
              {lightboxIndex! < filteredItems.length - 1 && (
                <button
                  onClick={goNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-gold transition-colors bg-black/30 hover:bg-black/50 rounded-full p-2"
                >
                  <IoChevronForward size={28} />
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
