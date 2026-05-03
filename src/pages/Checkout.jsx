import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext';
import { crearOrden } from '../api/ordenes';
import { formatPrecio } from '../utils/formatPrecio';
import { handleError } from '../utils/handleError';
import Layout from '../components/Layout';

const COSTO_ENVIO = 3990;

const REGIONES = [
    'Metropolitana', 'Valparaíso', 'Biobío', 'La Araucanía',
    'Los Lagos', 'O\'Higgins', 'Maule', 'Antofagasta',
    'Tarapacá', 'Atacama', 'Coquimbo', 'Los Ríos',
    'Arica y Parinacota', 'Aysén', 'Magallanes',
];

export default function Checkout() {
    const { items, subtotal, vaciarCarrito } = useCarrito();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [form, setForm] = useState({
        nombre: '', email: '', telefono: '',
        direccion: '', ciudad: '', region: 'Metropolitana',
        codigo_postal: '',
    });

    // Si el carrito está vacío redirigir al catálogo
    if (items.length === 0) return <Navigate to="/catalogo" />;

    const total = subtotal + COSTO_ENVIO;

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const datos = {
            ...form,
            items: items.map(i => ({ variante_id: i.varianteId, cantidad: i.cantidad })),
        };

        try {
            const res = await crearOrden(datos);
            const { orden_numero, url_pago } = res.data;
            sessionStorage.setItem('orden_numero', orden_numero);
            window.location.href = url_pago;
        } catch (err) {
            setError(handleError(err));
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-5xl mx-auto px-6 py-10">

                <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Formulario */}
                    <form onSubmit={handleSubmit} className="md:col-span-2 space-y-6">

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        {/* Datos personales */}
                        <div className="bg-white rounded-xl shadow p-6">
                            <h2 className="font-semibold text-gray-800 mb-4">Datos personales</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre completo *</label>
                                    <input
                                        type="text"
                                        name="nombre"
                                        value={form.nombre}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                                        placeholder="María González"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                                        placeholder="correo@gmail.com"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono *</label>
                                    <input
                                        type="tel"
                                        name="telefono"
                                        value={form.telefono}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                                        placeholder="+56912345678"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Datos de envío */}
                        <div className="bg-white rounded-xl shadow p-6">
                            <h2 className="font-semibold text-gray-800 mb-4">Dirección de envío</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Dirección *</label>
                                    <input
                                        type="text"
                                        name="direccion"
                                        value={form.direccion}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                                        placeholder="Av. Las Condes 1234, Dpto 5B"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad *</label>
                                    <input
                                        type="text"
                                        name="ciudad"
                                        value={form.ciudad}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                                        placeholder="Santiago"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Región *</label>
                                    <select
                                        name="region"
                                        value={form.region}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                                    >
                                        {REGIONES.map(r => (
                                            <option key={r} value={r}>{r}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Código postal</label>
                                    <input
                                        type="text"
                                        name="codigo_postal"
                                        value={form.codigo_postal}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                                        placeholder="Opcional"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Botón pagar */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gray-900 hover:bg-gray-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-semibold transition-colors"
                        >
                            {loading ? 'Procesando...' : `Pagar ${formatPrecio(total)}`}
                        </button>
                    </form>

                    {/* Resumen orden */}
                    <div className="bg-white rounded-xl shadow p-6 h-fit">
                        <h2 className="font-semibold text-gray-800 mb-4">Tu orden</h2>
                        <div className="space-y-3 mb-4">
                            {items.map(item => (
                                <div key={item.varianteId} className="flex justify-between text-sm">
                                    <div>
                                        <p className="text-gray-800 font-medium">{item.productoNombre}</p>
                                        <p className="text-gray-400">{item.color} · {item.talla} · x{item.cantidad}</p>
                                    </div>
                                    <span className="text-gray-700 font-medium">
                                        {formatPrecio(item.precio * item.cantidad)}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>{formatPrecio(subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Envío</span>
                                <span>{formatPrecio(COSTO_ENVIO)}</span>
                            </div>
                            <div className="flex justify-between font-bold text-gray-800 pt-1">
                                <span>Total</span>
                                <span>{formatPrecio(total)}</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </Layout>
    );
}