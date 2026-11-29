import { useEffect, useState } from 'react';
import { LuArrowUp } from 'react-icons/lu';
import Navbar from './components/Header/Navbar';
import Hero from './components/Hero/Hero';
import Inclusion from './components/sections/Inclusion';
import NinosAdolescentes from './components/sections/NinosAdolescentes';
import Jovenes from './components/sections/Jovenes';
import LibrosSugeridos from './components/sections/LibrosSugeridos';
import TalleresYCapacitaciones from './components/sections/TalleresYCapacitaciones';
import Contacto from './components/sections/Contacto';
import Footer from './components/Footer/Footer';
import useReveal from './hooks/useReveal';
import { ContenidoContext, useContenidoEnVivo } from './hooks/useContenido';
import './App.css';

function App() {
  const [showTop, setShowTop] = useState(false);
  const contenido = useContenidoEnVivo();
  // Si llega contenido nuevo de Supabase, las tarjetas nuevas también tienen que aparecer.
  useReveal(contenido);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <ContenidoContext.Provider value={contenido}>
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <Inclusion />
        <NinosAdolescentes />
        <Jovenes />
        <LibrosSugeridos />
        <TalleresYCapacitaciones />
        <Contacto />
      </main>
      <Footer />

      <button
        type="button"
        className={`back-to-top ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Volver arriba"
        tabIndex={showTop ? 0 : -1}
      >
        <LuArrowUp aria-hidden="true" />
      </button>
    </div>
    </ContenidoContext.Provider>
  );
}

export default App;
