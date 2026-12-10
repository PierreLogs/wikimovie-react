function Cart({carrito, total, adicionarProducto, disminuirProducto, eliminarProducto, vaciarCarrito, comprar}) {


    return (
        <section>
            <h3>Tu Carrito</h3>

            {carrito.length === 0 ? (
                <p>No hay productos seleccionados.</p>
            ) : (
                <ul>
                    {carrito.map(item => (
                        <li key={item.id}>
                            {item.producto} |
                            Cantidad: {item.cantidad} |
                            Precio: S/ {item.precio.toFixed(2)} |
                            Importe: S/ {(item.precio * item.cantidad).toFixed(2)}
                            <button onClick={() => adicionarProducto(item)}>+</button>
                            <button onClick={() => disminuirProducto(item)}>-</button>
                            <button onClick={() => eliminarProducto(item)}>Eliminar</button>
                        </li>
                    ))}
                </ul>
            )}
            <p>
                <strong>Total de la compra:</strong> {" "}
                S/ {total.toFixed(2)}
            </p>
            <button
                onClick={vaciarCarrito}
                disabled={carrito.length === 0}
            >
                Vaciar carrito
            </button>
            <button onClick={comprar}>
                Comprar
            </button>
        </section>
    );
}

export default Cart;