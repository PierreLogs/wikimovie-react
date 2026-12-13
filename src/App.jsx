// App.jsx · Componente principal de WikiMovie.
// Arma la página: cabecera, el contenido de la página elegida y el pie.

import { useState } from "react";
// React Router: cada dirección (/cartelera, /contacto...) muestra su página
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import CinemaListing from "./pages/CinemaListing.jsx";
import Search from "./pages/Search.jsx";
import MyList from "./pages/MyList.jsx";
import Tickets from "./pages/Tickets.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  // Modo claro u oscuro. Al abrir la página se lee lo que guardó
  // localStorage la última vez; si nunca se guardó, empieza en oscuro.
  const [modoClaro, setModoClaro] = useState(localStorage.getItem("modo") == "claro");

  // Botón de modo: cambia el estado y lo guarda en el navegador
  function cambiarModo() {
    if (modoClaro == false) {
      setModoClaro(true);
      localStorage.setItem("modo", "claro");
    } else {
      setModoClaro(false);
      localStorage.setItem("modo", "oscuro");
    }
  }

  return (
    // La clase "claro" va en este div: cambia las variables de color de todo
    <div className={modoClaro ? "pagina claro" : "pagina"}>
      <div id="contenedor">
        <Header modoClaro={modoClaro} cambiarModo={cambiarModo} />

        {/* Routes elige qué página mostrar según la dirección del navegador */}
        <main id="contenido" className="bloque">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cartelera" element={<CinemaListing />} />
            <Route path="/buscar" element={<Search />} />
            <Route path="/mi-lista" element={<MyList />} />
            <Route path="/entradas" element={<Tickets />} />
            <Route path="/acerca" element={<About />} />
            <Route path="/contacto" element={<Contact />} />
            {/* Cualquier otra dirección */}
            <Route path="*" element={<h2 className="titulo-pagina">Página no encontrada</h2>} />
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
