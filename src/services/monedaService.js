const API_URL = "https://api.frankfurter.dev/v2/rates";

export async function obtenerTasas(){
    const url = `${API_URL}?base=PEN&quotes=USD,EUR,GBP`;

    const respuesta = await fetch(url);

    if(!respuesta.ok){
        throw new Error("No se pudieron obtener las tasas de cambio.");
    }

    const datos = await respuesta.json();

    const tasas = {};

    datos.forEach((moneda) => {
        tasas[moneda.quote] = moneda.rate;
    });

    if(!tasas.USD || !tasas.EUR || !tasas.GBP){
        throw new Error("La API no devolvió todas las monedas solicitadas");
    }

    return {
        tasas,
        fecha: datos[0].date
    }
}