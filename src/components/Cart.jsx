function Cart({carrito, total, adicionarProducto, disminuirProducto, eliminarProducto, vaciarCarrito, comprar}) {


    return (
        <section className="menu__cart">
            <h3>Tu Carrito</h3>

            <div className="cart__cant">
                {carrito.length === 0 ? (
                    <p className="cant__list">
                        No hay productos seleccionados.
                    </p>
                ) : (
                    <ul className="cant__list">
                        {carrito.map(item => (
                            <li className="cart__item" key={item.id}>
                                <strong>{item.producto}</strong>

                                <p>Cantidad: {item.cantidad}</p>
                                <p>Precio: S/ {item.precio.toFixed(2)}</p>
                                <p>
                                    Importe: S/ {
                                    (item.precio * item.cantidad).toFixed(2)
                                }
                                </p>

                                <div className="cart__acciones">
                                    <button onClick={() => adicionarProducto(item)}>+</button>
                                    <button onClick={() => disminuirProducto(item)}>-</button>
                                    <button onClick={() => eliminarProducto(item)}>
                                        Eliminar
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                <p className="cant__total">
                    <strong>Total de la compra:</strong>
                    <span>S/ {total.toFixed(2)}</span>
                </p>
            </div>

            <div className="cart__btn">
                <button
                    className="btn__comprar"
                    onClick={comprar}
                >
                    Comprar
                </button>

                <button
                    className="btn__vaciar"
                    onClick={vaciarCarrito}
                    disabled={carrito.length === 0}
                >
                    Vaciar carrito
                </button>
            </div>
        </section>
    );
}

export default Cart;