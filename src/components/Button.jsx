// Botón general de la página: recibe el texto y la función del clic.
// clase es opcional: "principal" (celeste) o "pequeno" (horarios).
function Button({ id, texto, alHacerClic, clase }) {
  let nombreClase = "boton";
  if (clase) {
    nombreClase = "boton " + clase;
  }
  return (
    <button id={id} className={nombreClase} onClick={alHacerClic}>
      {texto}
    </button>
  );
}

export default Button;
