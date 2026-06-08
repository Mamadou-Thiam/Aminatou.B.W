import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Accueil from "./pages/Accueil";
import APropos from "./pages/APropos";
import Cycles from "./pages/Cycles";
import Resultats from "./pages/Resultats";
import Galerie from "./pages/Galerie";
import Inscriptions from "./pages/Inscriptions";
import Actualites from "./pages/Actualites";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/cycles" element={<Cycles />} />
          <Route path="/resultats" element={<Resultats />} />
          <Route path="/galerie" element={<Galerie />} />
          <Route path="/inscriptions" element={<Inscriptions />} />
          <Route path="/actualites" element={<Actualites />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
