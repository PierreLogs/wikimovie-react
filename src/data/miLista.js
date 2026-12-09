// miLista.js · Guardar y leer "Mi lista" en el navegador (bloque B02).
// La usan dos páginas: Mi lista (para mostrarla) y Buscar (para el botón «Agregar a Mi lista").
// localStorage solo guarda texto, por eso convertimos el arreglo con JSON.

// Nombre con el que se guarda en localStorage
const CLAVE_LISTA = "miLista";

// Devuelve el arreglo guardado, o un arreglo vacío si todavía no hay nada.
// Cada película es un objeto así: { titulo: "The Odyssey", vista: false }
export function leerLista() {
  const texto = localStorage.getItem(CLAVE_LISTA);
  if (texto == null) {
    return [];
  }
  return JSON.parse(texto); // de texto a arreglo
}

// Guarda el arreglo completo
export function guardarLista(lista) {
  localStorage.setItem(CLAVE_LISTA, JSON.stringify(lista)); // de arreglo a texto
}

// Dice si un título ya está en la lista, sin importar mayúsculas
export function yaEstaEnLista(lista, titulo) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].titulo.toLowerCase() == titulo.toLowerCase()) {
      return true;
    }
  }
  return false;
}
