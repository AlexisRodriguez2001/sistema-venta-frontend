import { Link, useNavigate } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext';
import { formatPrecio } from '../utils/formatPrecio';
import Layout from '../components/Layout';

const COSTO_ENVIO = 3990;

export default function Carrito() {
    const { items, actualizarCantidad, eliminarItem, subtotal, totalItems } = useCarrito();
    const navigate = useNavigate();

    if (items.length === 0) return (
        <Layout>
            <div className="max-w-2xl mx-auto px-6 py-20 text-center">
                <p className="text-6xl mb-6">🛒</p>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Tu carrito está vacío</h2>
                <p className="text-gray-500 mb-8">Agrega productos desde el catálogo para continuar.</p>
                <Link
                    to="/catalogo"
                    className="bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-700 transition-colors"
                >
                    Ver catálogo
                </Link>
            </div>
        </Layout>
    );

    const total = subtotal + COSTO_ENVIO;

    return (
        <Layout>
            <div className="max-w-5xl mx-auto px-6 py-10">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Carrito</h1>
                    <p className="text-gray-500 mt-1">{totalItems} {totalItems === 1 ? 'producto' : 'productos'}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Lista de items */}
                    <div className="md:col-span-2 space-y-4">
                        {items.map(item => (
                            <div key={item.varianteId} className="bg-white rounded-xl shadow p-4 flex gap-4">

                                {/* Imagen */}
                                <div className="bg-gray-100 rounded-lg w-20 h-20 flex items-center justify-center shrink-0">
                                    {item.imagen ? (
                                        <img
                                            src={item.imagen.startsWith('http') ? item.imagen : `${import.meta.env.VITE_MEDIA_URL}${item.imagen}`}
                                            alt={item.productoNombre}
                                            className="w-full h-full object-cover rounded-lg"
                                        />
                                    ) : (
                                        <span className="text-2xl">👗</span>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="flex-1">
                                    <p className="font-medium text-gray-800">{item.productoNombre}</p>
                                    <p className="text-sm text-gray-400">{item.color} · Talla {item.talla}</p>
                                    <p className="text-sm font-semibold text-gray-700 mt-1">
                                        {formatPrecio(item.precio)}
                                    </p>
                                </div>

                                {/* Cantidad */}
                                <div className="flex flex-col items-end justify-between">
                                    <button
                                        onClick={() => eliminarItem(item.varianteId)}
                                        className="text-gray-300 hover:text-red-500 transition-colors text-lg"
                                    >
                                        ✕
                                    </button>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => actualizarCantidad(item.varianteId, item.cantidad - 1)}
                                            className="w-7 h-7 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 flex items-center justify-center text-sm"
                                        >
                                            −
                                        </button>
                                        <span className="text-sm font-medium w-6 text-center">{item.cantidad}</span>
                                        <button
                                            onClick={() => actualizarCantidad(item.varianteId, item.cantidad + 1)}
                                            disabled={item.cantidad >= item.stockDisponible}
                                            className="w-7 h-7 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-40 flex items-center justify-center text-sm"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <p className="text-sm font-bold text-gray-800">
                                        {formatPrecio(item.precio * item.cantidad)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Resumen */}
                    <div className="bg-white rounded-xl shadow p-6 h-fit">
                        <h2 className="font-semibold text-gray-800 mb-4">Resumen</h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>{formatPrecio(subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Envío</span>
                                <span>{formatPrecio(COSTO_ENVIO)}</span>
                            </div>
                            <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-800">
                                <span>Total</span>
                                <span>{formatPrecio(total)}</span>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate('/checkout')}
                            className="w-full mt-6 bg-gray-900 hover:bg-gray-700 text-white py-3 rounded-xl font-semibold text-sm transition-colors"
                        >
                            Ir a pagar
                        </button>
                        <Link
                            to="/catalogo"
                            className="block text-center text-sm text-gray-400 hover:text-gray-600 mt-3"
                        >
                            Seguir comprando
                        </Link>
                    </div>
                </div>
            </div>
        </Layout>
    );
}