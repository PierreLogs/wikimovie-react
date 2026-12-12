// Tarjeta de película: la usan Inicio, Cartelera, Buscar y Mi lista.
// Recibe los datos por props (imagen, titulo, genero).
// children es lo que se escribe entre <Card> y </Card>:
// en Cartelera son los botones de horario; en Inicio no va nada.
function Card({ imagen, titulo, genero, children }) {
  return (
    <div className="tarjeta-pelicula">
      <img className="poster" src={imagen} alt={titulo} />
      <p className="titulo-pelicula">{titulo}</p>
      <p className="genero-pelicula">{genero}</p>
      {children}
    </div>
  );
}

export default Card;
