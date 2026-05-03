import api from './axios';

export const crearOrden = (datos) => api.post('/ordenes/', datos);
export const getEstadoOrden = (numero) => api.get(`/ordenes/${numero}/`);