// Botón general de la página: recibe el texto y la función del clic.
function Button({ id, texto, alHacerClic }) {
  return (
    <button id={id} className="boton" onClick={alHacerClic}>
      {texto}
    </button>
  );
}

export default Button;
