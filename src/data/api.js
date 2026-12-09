// api.js · Datos para conectarnos a la API de OMDb (bloque B02).
// OMDb es una base de datos de películas en internet. Le mandamos una dirección (URL)
// con lo que queremos y nos responde con los datos en formato JSON.

// Clave gratuita de OMDb: permite 1000 consultas por día
const CLAVE_OMDB = "17cda653";

// Dirección base de la API
const URL_OMDB = "https://www.omdbapi.com/";

// Dirección para buscar películas por título.
// encodeURIComponent cambia los espacios y tildes para que viajen bien en la URL.
export function urlBusqueda(titulo) {
  return URL_OMDB + "?apikey=" + CLAVE_OMDB + "&type=movie&s=" + encodeURIComponent(titulo);
}

// Dirección para pedir la ficha completa de una película por su código de IMDb (ej. tt33764258)
export function urlFicha(codigo) {
  return URL_OMDB + "?apikey=" + CLAVE_OMDB + "&plot=full&i=" + codigo;
}
