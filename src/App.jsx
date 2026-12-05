// App.jsx · Componente principal de WikiMovie.
// Arma la página: cabecera, el contenido de la página elegida y el pie.

import { useState } from "react";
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
  // Página que se ve ahora. Empieza en Inicio.
  // Es una sola página (SPA): cambiar de página es cambiar este estado.
  const [pagina, setPagina] = useState("inicio");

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

  // Elegir qué página mostrar según el estado
  let contenido;
  if (pagina == "inicio") {
    contenido = <Home cambiarPagina={setPagina} />;
  } else if (pagina == "cartelera") {
    contenido = <CinemaListing />;
  } else if (pagina == "buscar") {
    contenido = <Search />;
  } else if (pagina == "milista") {
    contenido = <MyList />;
  } else if (pagina == "entradas") {
    contenido = <Tickets />;
  } else if (pagina == "acerca") {
    contenido = <About />;
  } else {
    contenido = <Contact />;
  }

  return (
    // La clase "claro" cambia los colores de toda la página (ver index.css)
    <div className={modoClaro ? "pagina claro" : "pagina"}>
      <div id="contenedor">
        <Header
          pagina={pagina}
          cambiarPagina={setPagina}
          modoClaro={modoClaro}
          cambiarModo={cambiarModo}
        />
        <main id="contenido" className="bloque">
          {contenido}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
