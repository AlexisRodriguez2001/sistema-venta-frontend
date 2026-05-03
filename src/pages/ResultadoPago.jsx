import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext';
import { getEstadoOrden } from '../api/ordenes';
import { formatPrecio } from '../utils/formatPrecio';
import Layout from '../components/Layout';

export default function ResultadoPago() {
    const { vaciarCarrito } = useCarrito();
    const [orden, setOrden] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sinOrden, setSinOrden] = useState(false);

    useEffect(() => {
        const numero = sessionStorage.getItem('orden_numero');

        if (!numero) {
            setSinOrden(true);
            setLoading(false);
            return;
        }

        getEstadoOrden(numero)
            .then(res => {
                setOrden(res.data);
                if (res.data.estado === 'pagada') {
                    vaciarCarrito();
                    sessionStorage.removeItem('orden_numero');
                }
            })
            .catch(() => setOrden(null))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <Layout>
            <div className="max-w-2xl mx-auto px-6 py-20 text-center">
                <p className="text-gray-400 text-lg">Verificando tu pago...</p>
            </div>
        </Layout>
    );

    // Sin número de orden en sessionStorage
    if (sinOrden) return (
        <Layout>
            <div className="max-w-2xl mx-auto px-6 py-20 text-center">
                <p className="text-5xl mb-6">🔍</p>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">No encontramos tu orden</h2>
                <p className="text-gray-500 mb-8">Accediste a esta página directamente o tu sesión expiró.</p>
                <Link to="/" className="bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-700 transition-colors">
                    Ir al inicio
                </Link>
            </div>
        </Layout>
    );

    // Error al obtener la orden
    if (!orden) return (
        <Layout>
            <div className="max-w-2xl mx-auto px-6 py-20 text-center">
                <p className="text-5xl mb-6">⚠️</p>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Error al verificar tu pago</h2>
                <p className="text-gray-500 mb-8">No pudimos obtener el estado de tu orden. Contacta soporte.</p>
                <Link to="/checkout" className="bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-700 transition-colors">
                    Volver al checkout
                </Link>
            </div>
        </Layout>
    );

    // Pago exitoso
    if (orden.estado === 'pagada') return (
        <Layout>
            <div className="max-w-2xl mx-auto px-6 py-16">
                <div className="text-center mb-10">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-4xl">✓</span>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">¡Gracias por tu compra!</h1>
                    <p className="text-gray-500">
                        Te enviamos un correo a <span className="font-medium">{orden.email}</span> con los detalles.
                    </p>
                </div>

                {/* Detalle de la orden */}
                <div className="bg-white rounded-xl shadow p-6 mb-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="font-semibold text-gray-800">Orden</h2>
                        <span className="text-sm font-mono bg-gray-100 text-gray-600 px-3 py-1 rounded-lg">
                            #{orden.numero?.slice(0, 8).toUpperCase()}
                        </span>
                    </div>

                    <div className="space-y-3 mb-4">
                        {orden.items?.map((item, i) => (
                            <div key={i} className="flex justify-between text-sm">
                                <div>
                                    <p className="text-gray-800 font-medium">{item.variante_detalle?.producto}</p>
                                    <p className="text-gray-400">
                                        {item.variante_detalle?.color} · {item.variante_detalle?.talla} · x{item.cantidad}
                                    </p>
                                </div>
                                <span className="text-gray-700 font-medium">
                                    {formatPrecio(parseFloat(item.subtotal))}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Envío</span>
                            <span>{formatPrecio(parseFloat(orden.costo_envio || 3990))}</span>
                        </div>
                        <div className="flex justify-between font-bold text-gray-800">
                            <span>Total pagado</span>
                            <span>{formatPrecio(parseFloat(orden.total))}</span>
                        </div>
                    </div>
                </div>

                <div className="text-center">
                    <Link
                        to="/"
                        className="bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-700 transition-colors"
                    >
                        Volver al inicio
                    </Link>
                </div>
            </div>
        </Layout>
    );

    // Pago cancelado o pendiente
    return (
        <Layout>
            <div className="max-w-2xl mx-auto px-6 py-20 text-center">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">✕</span>
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">El pago no se completó</h1>
                <p className="text-gray-500 mb-2">
                    Estado de tu orden: <span className="font-medium capitalize">{orden.estado}</span>
                </p>
                <p className="text-gray-400 text-sm mb-8">
                    Tu carrito sigue guardado. Puedes intentarlo nuevamente.
                </p>
                <Link
                    to="/checkout"
                    className="bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-700 transition-colors"
                >
                    Volver al checkout
                </Link>
            </div>
        </Layout>
    );
}