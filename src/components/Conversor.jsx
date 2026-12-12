import {useState} from "react";
import "../styles/Conversor.css";
import {obtenerTasas} from "../services/monedaService.js";

function Conversor(){
    const [importe, setImporte] = useState("");
    const [monedaDestino, setMonedaDestino] = useState("USD");
    const [resultado, setResultado] = useState(null);
    const [fechaTasa, setFechaTasa] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);
    const [tasaUtilizada, setTasaUtilizada] = useState(null);
    const [monedaConvertida, setMonedaConvertida] = useState("USD");

    async function convertirMoneda(){
        const valor = Number(importe);


        if (importe.trim() === "" || !Number.isFinite(valor) || valor <= 0) {
            setError("Ingresa un importe mayor que cero.");
            setResultado(null);
            return;
        }

        setCargando(true);
        setError("");
        setResultado(null);

        try {
            const respuesta = await obtenerTasas();
            const tasa = respuesta.tasas[monedaDestino];

            setTasaUtilizada(tasa);
            setMonedaConvertida(monedaDestino);
            setResultado(valor * tasa);
            setFechaTasa(respuesta.fecha);

        } catch (error) {
            console.error("Error al convertir moneda:", error);
            setError("No se pudieron obtener las tasas. Inténtalo nuevamente.");
        } finally {
            setCargando(false);
        }
    }

    function limpiarConversor() {
        setImporte("");
        setMonedaDestino("USD");
        setResultado(null);
        setFechaTasa("");
        setError("");
        setTasaUtilizada(null);
        setMonedaConvertida("USD");
    }

    return(
        <section className="conversor__panel">
            <h2 className="titulo__seccion">
                Conversor de monedas
            </h2>

            <div className="conversor__campo">
                <label htmlFor="importe" className="etiqueta__campo">
                    Importe en soles (PEN)
                </label>

                <input
                    id="importe"
                    className="campo"
                    type="number"
                    min="0"
                    step="0.01"
                    value={importe}
                    onChange={(evento) => setImporte(evento.target.value)}
                    placeholder="Ejemplo: 100"
                />
            </div>

            <div className="conversor__campo">
                <label htmlFor="monedaDestino" className="etiqueta-campo">
                    Convertir a
                </label>

                <select
                    id="monedaDestino"
                    className="campo"
                    value={monedaDestino}
                    onChange={(evento) => setMonedaDestino(evento.target.value)}
                >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                </select>
            </div>
            <button
                className="btn__convertir"
                onClick={convertirMoneda}
                disabled={cargando}
            >
                {cargando ? "Consultando..." : "Convertir"}
            </button>
            <button
                className="btn__limpiar"
                onClick={limpiarConversor}
                disabled={cargando}
            >
                Limpiar
            </button>
            {error && (
                <p className="conversor__error" role="alert">
                    {error}
                </p>
            )}

            {resultado !== null && (
                <div className="conversor__resultado" aria-live="polite">
                    <p>Resultado de la conversión:</p>
                    <h3>
                        {
                            new Intl.NumberFormat("es-PE",{
                                style: "currency",
                                currency: monedaConvertida
                            }).format(resultado)
                        }
                    </h3>

                    <p>
                        1 PEN = {monedaConvertida}
                        {""}
                        {tasaUtilizada.toFixed(5)}
                    </p>

                    <small>
                        Fecha de referencia: {fechaTasa}
                    </small>
                </div>
            )}
        </section>
    )
}

export default Conversor;