import React from 'react';
// Importación de componentes de la página
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Characters from './components/Characters';
import Features from './components/Features';
import Footer from './components/Footer';

/**
 * Componente Principal de la Aplicación
 * Estructura la landing page ensamblando todas las secciones.
 */
function App() {
  return (
    <div className="App">
      {/* Barra de navegación superior */}
      <Navbar />

      {/* Sección Hero (Principal) */}
      <Hero />

      {/* Sección de Personajes */}
      <Characters />

      {/* Sección de Características del juego */}
      <Features />

      {/* Pie de página */}
      <Footer />
    </div>
  );
}

export default App;
