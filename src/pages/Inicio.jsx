import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProductos, getCategorias } from '../api/productos';
import { mockProductos, mockCategorias } from '../mocks/productos';
import { formatPrecio } from '../utils/formatPrecio';
import Layout from '../components/Layout';

const USE_MOCK = false;

export default function Inicio() {
    const [destacados, setDestacados] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const cargarDatos = async () => {
            try {
                if (USE_MOCK) {
                    setDestacados(mockProductos.results);
                    setCategorias(mockCategorias);
                } else {
                    const [prodRes, catRes] = await Promise.all([
                        getProductos({ destacado: true }),
                        getCategorias(),
                    ]);
                    setDestacados(prodRes.data.results);
                    setCategorias(catRes.data.results);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        cargarDatos();
    }, []);

    return (
        <Layout>
            {/* Hero */}
            <section className="bg-gray-900 text-white py-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl font-bold mb-4">Nueva Colección</h1>
                    <p className="text-gray-400 text-lg mb-8">Ropa de calidad para cada ocasión</p>
                    <Link
                        to="/catalogo"
                        className="bg-white text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                    >
                        Ver catálogo
                    </Link>
                </div>
            </section>

            {/* Categorías */}
            {categorias.length > 0 && (
                <section className="max-w-6xl mx-auto px-6 py-12">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Categorías</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {categorias.map(cat => (
                            <Link
                                key={cat.id}
                                to={`/catalogo?categoria=${cat.slug}`}
                                className="bg-white rounded-xl shadow p-6 text-center hover:shadow-md transition-shadow"
                            >
                                <p className="font-semibold text-gray-800">{cat.nombre}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Productos destacados */}
            <section className="max-w-6xl mx-auto px-6 py-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Destacados</h2>
                {loading ? (
                    <p className="text-gray-400">Cargando productos...</p>
                ) : destacados.length === 0 ? (
                    <p className="text-gray-400">No hay productos destacados aún.</p>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {destacados.map(producto => (
                            <TarjetaProducto key={producto.id} producto={producto} />
                        ))}
                    </div>
                )}
            </section>
        </Layout>
    );
}

function TarjetaProducto({ producto }) {
    const imagenUrl = producto.imagen_principal
        ? `${import.meta.env.VITE_MEDIA_URL}${producto.imagen_principal}`
        : null;

    return (
        <Link to={`/producto/${producto.slug}`} className="group">
            <div className="bg-white rounded-xl shadow overflow-hidden hover:shadow-md transition-shadow">
                {/* Imagen */}
                <div className="bg-gray-100 h-48 flex items-center justify-center">
                    {imagenUrl ? (
                        <img src={imagenUrl} alt={producto.nombre} className="h-full w-full object-cover" />
                    ) : (
                        <span className="text-4xl">👗</span>
                    )}
                </div>
                {/* Info */}
                <div className="p-4">
                    <p className="font-medium text-gray-800 text-sm mb-1">{producto.nombre}</p>
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">
                            {formatPrecio(parseFloat(producto.precio_oferta || producto.precio))}
                        </span>
                        {producto.precio_oferta && (
                            <span className="text-xs text-gray-400 line-through">
                                {producto.precio_oferta && formatPrecio(parseFloat(producto.precio))}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}