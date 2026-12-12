import productos from "../data/productos.js";
import Cart from "../components/Cart.jsx";
import {useState, useEffect} from "react";
import Swal from "sweetalert2";
import Conversor from "../components/Conversor.jsx";
import "../styles/Tickets.css";

function Tickets() {
    const [carrito, setCarrito] = useState(() => {
        try{
            const carritoGuardado = localStorage.getItem("wikimovie-carrito");

            if(!carritoGuardado) {
                return [];
            }

            const carritoParseado = JSON.parse(carritoGuardado);

            if (!Array.isArray(carritoParseado)) {
                localStorage.removeItem("wikimovie-carrito");
                return [];
            }

            return carritoParseado;

        } catch(error){
                console.error("Error al recuperar el carrito: ", error);

                localStorage.removeItem("wikimovie-carrito");

                return [];
        }
    });

    useEffect(() => {
        try{
            localStorage.setItem(
                "wikimovie-carrito",
                JSON.stringify(carrito)
            );
        } catch(error) {
            console.error("Error al guardar el carrito: ", error);
        }
    },[carrito]);

    function agregarProducto(producto) {
        setCarrito(carritoActual => {

            const encontrado = carritoActual.find(
                item => item.id === producto.id
            );

            if (encontrado) {
                return carritoActual;
            }

            return [
                ...carritoActual,
                { ...producto, cantidad: 1 }
            ];
        });
    }

    function adicionarProducto(producto) {
        setCarrito(carritoActual => {
            return carritoActual.map(item =>
                item.id === producto.id
                ? { ...item, cantidad: item.cantidad + 1 } : item
            )
        })
    }

    function disminuirProducto(producto) {
        setCarrito(carritoActual =>
            carritoActual.map(item =>
                item.id === producto.id
                ? {...item, cantidad: Math.max(1, item.cantidad -1)} : item
            )
        )
    }

    function eliminarProducto(producto){
        setCarrito(carritoActual =>
            carritoActual.filter(
                item => item.id !== producto.id
            )
        )
    }

    function vaciarCarrito(){
        setCarrito([]);
    }

    async function comprar(){
        if(carrito.length === 0) {
            await Swal.fire({
                icon: 'info',
                title: "Carrito vacío",
                text: "No hay productos en el carrito."
            });
            return;
        }

        const resultado = await Swal.fire({
            icon: "question",
            title: "¿Confirmar compra?",
            text: `El total de tu compra es S/ ${total.toFixed(2)}`,
            showCancelButton: true,
            confirmButtonText: "Sí, comprar",
            cancelButtonText: "Cancelar"
        });

        if (resultado.isConfirmed){
            setCarrito([]);

            await Swal.fire({
                icon: "success",
                title: "¡Compra exitosa!",
                text: "Gracias por tu preferencia."
            })
        }
    }

    const total = carrito.reduce(
        (acumulado, item) => acumulado + (item.precio * item.cantidad), 0
    );

    return (
    <>
        <h2 className="titulo-pagina">Entradas y confitería</h2>
        <p className="subtitulo-pagina">
            Elige tus entradas y combos, y revisa el total de tu compra.
        </p>

        <div className="Grid__menu">
            <section className="ticket">
                <h3>Productos disponibles</h3>

                <ul className="menu__ticket">
                    {productos.map(producto => (
                        <li className="product" key={producto.id}>
                            <div className="ticket__general__info">
                                <div>
                                    <strong>{producto.producto}</strong>
                                    <p>S/ {producto.precio.toFixed(2)}</p>
                                </div>
                            </div>

                            <button onClick={() => agregarProducto(producto)}>
                                Agregar
                            </button>
                        </li>
                    ))}
                </ul>
            </section>

            <Cart
                carrito={carrito}
                total={total}
                adicionarProducto={adicionarProducto}
                disminuirProducto={disminuirProducto}
                eliminarProducto={eliminarProducto}
                vaciarCarrito={vaciarCarrito}
                comprar={comprar}
            />

            <div className="menu__prices">
                <Conversor />
            </div>
        </div>
    </>
  );
}

export default Tickets;