// Tarjeta de película: la usan Inicio, Cartelera, Buscar y Mi lista.
// Recibe los datos por props (imagen, titulo, genero).
function Card({ imagen, titulo, genero }) {
  return (
    <div className="tarjeta-pelicula">
      <img className="poster" src={imagen} alt={titulo} />
      <p className="titulo-pelicula">{titulo}</p>
      <p className="genero-pelicula">{genero}</p>
    </div>
  );
}

export default Card;
