import { createContext, useContext, useState, useEffect } from 'react';

const CarritoContext = createContext(null);

export const CarritoProvider = ({ children }) => {
    const [items, setItems] = useState(() => {
        const guardado = localStorage.getItem('carrito');
        return guardado ? JSON.parse(guardado) : [];
    });

    // Guardar en localStorage cada vez que cambian los items
    useEffect(() => {
        localStorage.setItem('carrito', JSON.stringify(items));
    }, [items]);

    const agregarItem = (variante, producto, cantidad = 1) => {
        setItems(prev => {
            const existe = prev.find(i => i.varianteId === variante.id);
            if (existe) {
                return prev.map(i =>
                    i.varianteId === variante.id
                        ? { ...i, cantidad: i.cantidad + cantidad }
                        : i
                );
            }
            return [...prev, {
                varianteId: variante.id,
                sku: variante.sku,
                talla: variante.talla,
                color: variante.color,
                productoNombre: producto.nombre,
                imagen: producto.imagen_principal,
                precio: parseFloat(producto.precio_final),
                cantidad,
                stockDisponible: variante.stock,
            }];
        });
    };

    const actualizarCantidad = (varianteId, cantidad) => {
        if (cantidad <= 0) return eliminarItem(varianteId);
        setItems(prev => prev.map(i =>
            i.varianteId === varianteId ? { ...i, cantidad } : i
        ));
    };

    const eliminarItem = (varianteId) =>
        setItems(prev => prev.filter(i => i.varianteId !== varianteId));

    const vaciarCarrito = () => setItems([]);

    const totalItems = items.reduce((acc, i) => acc + i.cantidad, 0);
    const subtotal = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

    return (
        <CarritoContext.Provider value={{
            items, agregarItem, actualizarCantidad, eliminarItem, vaciarCarrito,
            totalItems, subtotal
        }}>
            {children}
        </CarritoContext.Provider>
    );
};

export const useCarrito = () => useContext(CarritoContext);