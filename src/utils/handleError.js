export const handleError = (error) => {
    if (!error.response) {
        return 'Sin conexión. Verifica que el backend esté corriendo en puerto 8000.';
    }
    const { status, data } = error.response;
    if (status === 400) {
        if (data.error) return data.error;
        return Object.entries(data)
            .map(([campo, errores]) => `${campo}: ${errores}`)
            .join(' · ');
    }
    if (status === 404) return 'El recurso no fue encontrado.';
    return 'Error inesperado. Intenta nuevamente.';
};