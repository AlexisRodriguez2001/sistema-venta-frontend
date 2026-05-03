export const mockProductos = {
    count: 2,
    results: [
        {
            id: 1,
            slug: 'polera-basica-blanca',
            nombre: 'Polera Básica',
            descripcion: 'Polera de algodón 100% · Corte regular',
            precio: '12990.00',
            precio_oferta: '9990.00',
            precio_final: '9990.00',
            imagen_principal: null,
            imagenes: [],
            destacado: true,
            categoria: { id: 1, nombre: 'Poleras', slug: 'poleras' },
            variantes: [
                { id: 1, talla: 'S', color: 'Blanco', stock: 5, sku: 'POL-BL-S' },
                { id: 2, talla: 'M', color: 'Blanco', stock: 3, sku: 'POL-BL-M' },
                { id: 3, talla: 'L', color: 'Blanco', stock: 0, sku: 'POL-BL-L' },
                { id: 4, talla: 'S', color: 'Negro', stock: 8, sku: 'POL-NG-S' },
            ],
        },
        {
            id: 2,
            slug: 'jean-slim-azul',
            nombre: 'Jean Slim Fit',
            descripcion: 'Jean de tela denim · Corte slim',
            precio: '29990.00',
            precio_oferta: null,
            precio_final: '29990.00',
            imagen_principal: null,
            imagenes: [],
            destacado: true,
            categoria: { id: 2, nombre: 'Pantalones', slug: 'pantalones' },
            variantes: [
                { id: 5, talla: 'S', color: 'Azul', stock: 2, sku: 'JN-AZ-S' },
                { id: 6, talla: 'M', color: 'Azul', stock: 4, sku: 'JN-AZ-M' },
            ],
        },
    ]
};

export const mockCategorias = [
    { id: 1, nombre: 'Poleras', slug: 'poleras' },
    { id: 2, nombre: 'Pantalones', slug: 'pantalones' },
    { id: 3, nombre: 'Chaquetas', slug: 'chaquetas' },
    { id: 4, nombre: 'Accesorios', slug: 'accesorios' },
];