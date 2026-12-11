// Tarjeta de película: la usan Inicio, Cartelera, Buscar y Mi lista.
// Recibe los datos por props (imagen, titulo, genero).
// children es lo que se escribe entre <Card> y </Card>:
// en Cartelera son los botones de horario; en Inicio no va nada.

// Si la imagen no carga (por ejemplo, un póster de OMDb que ya no existe),
// ponemos la imagen "Sin póster". El if evita repetirlo si esa también fallara.
function ponerSinPoster(e) {
  if (e.target.src.indexOf("sin-poster.svg") == -1) {
    e.target.src = "/images/sin-poster.svg";
  }
}

function Card({ imagen, titulo, genero, children }) {
  return (
    <div className="tarjeta-pelicula">
      <img className="poster" src={imagen} alt={titulo} onError={ponerSinPoster} />
      <p className="titulo-pelicula">{titulo}</p>
      <p className="genero-pelicula">{genero}</p>
      {children}
    </div>
  );
}

export default Card;
