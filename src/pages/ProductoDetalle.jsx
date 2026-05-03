import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProducto } from '../api/productos';
import { useCarrito } from '../context/CarritoContext';
import { formatPrecio } from '../utils/formatPrecio';
import { handleError } from '../utils/handleError';
import Layout from '../components/Layout';

export default function ProductoDetalle() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const { agregarItem } = useCarrito();

    const [producto, setProducto] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [colorSeleccionado, setColorSeleccionado] = useState(null);
    const [tallaSeleccionada, setTallaSeleccionada] = useState(null);
    const [agregado, setAgregado] = useState(false);

    useEffect(() => {
        getProducto(slug)
            .then(res => setProducto(res.data))
            .catch(err => setError(handleError(err)))
            .finally(() => setLoading(false));
    }, [slug]);

    if (loading) return (
        <Layout>
            <div className="max-w-5xl mx-auto px-6 py-12 text-gray-400">Cargando producto...</div>
        </Layout>
    );

    if (error || !producto) return (
        <Layout>
            <div className="max-w-5xl mx-auto px-6 py-12">
                <p className="text-red-500">{error || 'Producto no encontrado.'}</p>
                <button onClick={() => navigate('/catalogo')} className="mt-4 text-blue-600 text-sm">
                    ← Volver al catálogo
                </button>
            </div>
        </Layout>
    );

    // Colores únicos disponibles
    const coloresDisponibles = [...new Set(producto.variantes.map(v => v.color))];

    // Tallas disponibles para el color seleccionado
    const tallasParaColor = producto.variantes
        .filter(v => v.color === colorSeleccionado)
        .map(v => ({ talla: v.talla, stock: v.stock }));

    // Variante exacta seleccionada
    const varianteSeleccionada = producto.variantes.find(
        v => v.color === colorSeleccionado && v.talla === tallaSeleccionada
    );

    const sinStock = varianteSeleccionada?.stock === 0;
    const puedeAgregar = varianteSeleccionada && !sinStock;

    const precioFinal = parseFloat(producto.precio_oferta || producto.precio);
    const precioOriginal = producto.precio_oferta ? parseFloat(producto.precio) : null;

    const imagenUrl = producto.imagen_principal
        ? producto.imagen_principal.startsWith('http')
            ? producto.imagen_principal
            : `${import.meta.env.VITE_MEDIA_URL}${producto.imagen_principal}`
        : null;

    const handleAgregar = () => {
        if (!puedeAgregar) return;
        agregarItem(varianteSeleccionada, {
            ...producto,
            precio_final: precioFinal.toString(),
        }, 1);
        setAgregado(true);
        setTimeout(() => setAgregado(false), 2000);
    };

    const handleColorClick = (color) => {
        setColorSeleccionado(color);
        setTallaSeleccionada(null); // resetear talla al cambiar color
    };

    return (
        <Layout>
            <div className="max-w-5xl mx-auto px-6 py-10">

                {/* Volver */}
                <button
                    onClick={() => navigate('/catalogo')}
                    className="text-gray-500 hover:text-gray-700 text-sm mb-6 flex items-center gap-1"
                >
                    ← Volver al catálogo
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                    {/* Imagen */}
                    <div className="bg-gray-100 rounded-2xl h-96 flex items-center justify-center overflow-hidden">
                        {imagenUrl ? (
                            <img src={imagenUrl} alt={producto.nombre} className="h-full w-full object-cover" />
                        ) : (
                            <span className="text-8xl">👗</span>
                        )}
                    </div>

                    {/* Info */}
                    <div>
                        <p className="text-sm text-gray-400 mb-1">{producto.categoria?.nombre}</p>
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">{producto.nombre}</h1>
                        <p className="text-gray-500 text-sm mb-4">{producto.descripcion}</p>

                        {/* Precio */}
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-3xl font-bold text-gray-900">
                                {formatPrecio(precioFinal)}
                            </span>
                            {precioOriginal && (
                                <span className="text-lg text-gray-400 line-through">
                                    {formatPrecio(precioOriginal)}
                                </span>
                            )}
                            {precioOriginal && (
                                <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-medium">
                                    Oferta
                                </span>
                            )}
                        </div>

                        {/* Selector de color */}
                        <div className="mb-4">
                            <p className="text-sm font-medium text-gray-700 mb-2">
                                Color {colorSeleccionado && <span className="text-gray-400 font-normal">— {colorSeleccionado}</span>}
                            </p>
                            <div className="flex gap-2 flex-wrap">
                                {coloresDisponibles.map(color => (
                                    <button
                                        key={color}
                                        onClick={() => handleColorClick(color)}
                                        className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${colorSeleccionado === color
                                                ? 'border-gray-900 bg-gray-900 text-white'
                                                : 'border-gray-300 text-gray-600 hover:border-gray-500'
                                            }`}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Selector de talla */}
                        {colorSeleccionado && (
                            <div className="mb-6">
                                <p className="text-sm font-medium text-gray-700 mb-2">Talla</p>
                                <div className="flex gap-2 flex-wrap">
                                    {tallasParaColor.map(({ talla, stock }) => (
                                        <button
                                            key={talla}
                                            onClick={() => stock > 0 && setTallaSeleccionada(talla)}
                                            disabled={stock === 0}
                                            className={`w-12 h-12 rounded-lg border text-sm font-medium transition-colors ${tallaSeleccionada === talla
                                                    ? 'border-gray-900 bg-gray-900 text-white'
                                                    : stock === 0
                                                        ? 'border-gray-200 text-gray-300 cursor-not-allowed line-through'
                                                        : 'border-gray-300 text-gray-600 hover:border-gray-500'
                                                }`}
                                        >
                                            {talla}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Stock disponible */}
                        {varianteSeleccionada && (
                            <p className="text-sm text-gray-500 mb-4">
                                {varianteSeleccionada.stock <= 3
                                    ? <span className="text-orange-500 font-medium">⚠️ Últimas {varianteSeleccionada.stock} unidades</span>
                                    : <span className="text-green-600">✓ {varianteSeleccionada.stock} disponibles</span>
                                }
                            </p>
                        )}

                        {/* Botón agregar */}
                        <button
                            onClick={handleAgregar}
                            disabled={!puedeAgregar}
                            className={`w-full py-4 rounded-xl font-semibold text-sm transition-colors ${agregado
                                    ? 'bg-green-500 text-white'
                                    : puedeAgregar
                                        ? 'bg-gray-900 hover:bg-gray-700 text-white'
                                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            {agregado
                                ? '✓ Agregado al carrito'
                                : !colorSeleccionado
                                    ? 'Selecciona un color'
                                    : !tallaSeleccionada
                                        ? 'Selecciona una talla'
                                        : sinStock
                                            ? 'Sin stock'
                                            : 'Agregar al carrito'}
                        </button>
                    </div>
                </div>
            </div>
        </Layout>
    );
}