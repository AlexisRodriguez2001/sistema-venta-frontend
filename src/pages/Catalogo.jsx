import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProductos, getCategorias } from '../api/productos';
import { formatPrecio } from '../utils/formatPrecio';
import Layout from '../components/Layout';

export default function Catalogo() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [loading, setLoading] = useState(true);
    const [count, setCount] = useState(0);
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 12;

    const categoriaActiva = searchParams.get('categoria') || '';
    const [search, setSearch] = useState(searchParams.get('search') || '');

    useEffect(() => {
        getCategorias()
            .then(res => setCategorias(res.data.results))
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        cargarProductos();
    }, [categoriaActiva, page]);

    const cargarProductos = async () => {
        setLoading(true);
        try {
            const params = { page };
            if (categoriaActiva) params.categoria = categoriaActiva;
            if (search) params.search = search;
            const res = await getProductos(params);
            setProductos(res.data.results);
            setCount(res.data.count);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
        cargarProductos();
    };

    const handleCategoria = (slug) => {
        setPage(1);
        if (slug) {
            setSearchParams({ categoria: slug });
        } else {
            setSearchParams({});
        }
    };

    const totalPaginas = Math.ceil(count / PAGE_SIZE);

    return (
        <Layout>
            <div className="max-w-6xl mx-auto px-6 py-10">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Catálogo</h1>
                    <p className="text-gray-500 mt-1">{count} productos disponibles</p>
                </div>

                <div className="flex flex-col md:flex-row gap-8">

                    {/* Sidebar filtros */}
                    <aside className="w-full md:w-56 shrink-0">

                        {/* Búsqueda */}
                        <form onSubmit={handleSearch} className="mb-6">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Buscar..."
                                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                                />
                                <button
                                    type="submit"
                                    className="bg-gray-800 text-white px-3 py-2 rounded-lg text-sm"
                                >
                                    🔍
                                </button>
                            </div>
                        </form>

                        {/* Categorías */}
                        <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Categorías</p>
                            <div className="space-y-1">
                                <button
                                    onClick={() => handleCategoria('')}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!categoriaActiva ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    Todas
                                </button>
                                {categorias.map(cat => (
                                    <button
                                        key={cat.id}
                                        onClick={() => handleCategoria(cat.slug)}
                                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${categoriaActiva === cat.slug ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'
                                            }`}
                                    >
                                        {cat.nombre}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Grid productos */}
                    <div className="flex-1">
                        {loading ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="bg-white rounded-xl shadow h-64 animate-pulse" />
                                ))}
                            </div>
                        ) : productos.length === 0 ? (
                            <div className="text-center py-20 text-gray-400">
                                <p className="text-4xl mb-4">🔍</p>
                                <p>No hay productos que coincidan con tu búsqueda.</p>
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                    {productos.map(producto => (
                                        <TarjetaProducto key={producto.id} producto={producto} />
                                    ))}
                                </div>

                                {/* Paginación */}
                                {totalPaginas > 1 && (
                                    <div className="flex justify-center gap-2 mt-10">
                                        <button
                                            onClick={() => setPage(p => p - 1)}
                                            disabled={page === 1}
                                            className="px-4 py-2 rounded-lg border border-gray-300 text-sm disabled:opacity-40 hover:bg-gray-50"
                                        >
                                            Anterior
                                        </button>
                                        <span className="px-4 py-2 text-sm text-gray-500">
                                            {page} / {totalPaginas}
                                        </span>
                                        <button
                                            onClick={() => setPage(p => p + 1)}
                                            disabled={page === totalPaginas}
                                            className="px-4 py-2 rounded-lg border border-gray-300 text-sm disabled:opacity-40 hover:bg-gray-50"
                                        >
                                            Siguiente
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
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
                <div className="bg-gray-100 h-52 flex items-center justify-center">
                    {imagenUrl ? (
                        <img src={imagenUrl} alt={producto.nombre} className="h-full w-full object-cover" />
                    ) : (
                        <span className="text-5xl">👗</span>
                    )}
                </div>
                {/* Info */}
                <div className="p-4">
                    <p className="text-xs text-gray-400 mb-1">{producto.categoria?.nombre}</p>
                    <p className="font-medium text-gray-800 text-sm mb-2">{producto.nombre}</p>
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