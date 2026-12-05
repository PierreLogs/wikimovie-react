// Header.jsx · Cabecera común: logo, menú y botón de modo oscuro / claro.
// Recibe de App.jsx (props):
//   pagina        → la página que se ve ahora, para marcar su enlace
//   cambiarPagina → función que cambia la página
//   modoClaro     → true o false, para el texto del botón
//   cambiarModo   → función del botón de modo

function Header({ pagina, cambiarPagina, modoClaro, cambiarModo }) {
  // Devuelve la clase del enlace: "activo" si es la página actual
  function claseEnlace(nombre) {
    if (pagina == nombre) {
      return "enlace-menu activo";
    }
    return "enlace-menu";
  }

  return (
    <header id="cabecera" className="bloque">
      <h1 id="logo">WikiMovie</h1>
      <nav id="menu">
        <button className={claseEnlace("inicio")} onClick={() => cambiarPagina("inicio")}>Inicio</button>
        <button className={claseEnlace("cartelera")} onClick={() => cambiarPagina("cartelera")}>Cartelera</button>
        <button className={claseEnlace("buscar")} onClick={() => cambiarPagina("buscar")}>Buscar películas</button>
        <button className={claseEnlace("milista")} onClick={() => cambiarPagina("milista")}>Mi lista</button>
        <button className={claseEnlace("entradas")} onClick={() => cambiarPagina("entradas")}>Entradas y confitería</button>
        <button className={claseEnlace("acerca")} onClick={() => cambiarPagina("acerca")}>Acerca de</button>
        <button className={claseEnlace("contacto")} onClick={() => cambiarPagina("contacto")}>Contacto</button>
      </nav>
      <button id="botonModo" onClick={cambiarModo}>
        {modoClaro ? "Modo oscuro" : "Modo oscuro / claro"}
      </button>
    </header>
  );
}

export default Header;
