import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext';

export default function Navbar() {
    const { totalItems } = useCarrito();
    const location = useLocation();
    const [menuAbierto, setMenuAbierto] = useState(false);

    const esActivo = (path) => location.pathname === path;

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

                {/* Logo */}
                <Link to="/" className="font-bold text-xl text-gray-800">
                    👗 SistemaVenta
                </Link>

                {/* Links desktop */}
                <div className="hidden md:flex gap-1">
                    <Link to="/" className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${esActivo('/') ? 'bg-gray-100 text-gray-800' : 'text-gray-600 hover:bg-gray-100'
                        }`}>
                        Inicio
                    </Link>
                    <Link to="/catalogo" className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${esActivo('/catalogo') ? 'bg-gray-100 text-gray-800' : 'text-gray-600 hover:bg-gray-100'
                        }`}>
                        Catálogo
                    </Link>
                </div>

                {/* Carrito + hamburguesa */}
                <div className="flex items-center gap-3">
                    {/* Ícono carrito con badge */}
                    <Link to="/carrito" className="relative p-2 text-gray-600 hover:text-gray-800">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        {totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    {/* Hamburguesa móvil */}
                    <button
                        onClick={() => setMenuAbierto(!menuAbierto)}
                        className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                    >
                        {menuAbierto ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Menú móvil */}
            {menuAbierto && (
                <div className="md:hidden border-t border-gray-100 px-4 py-3 space-y-1">
                    <Link to="/" onClick={() => setMenuAbierto(false)}
                        className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100">
                        Inicio
                    </Link>
                    <Link to="/catalogo" onClick={() => setMenuAbierto(false)}
                        className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100">
                        Catálogo
                    </Link>
                </div>
            )}
        </nav>
    );
}