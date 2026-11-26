export const productosIniciales = [
  { id: 1, nombre: 'Cuaderno profesional', codigo: 'CUA-001', categoria: 'Cuadernos', costo: 2.4, precio: 4.5, stock: 38, stockMinimo: 10, activo: true },
  { id: 2, nombre: 'Bolígrafo azul', codigo: 'ESC-014', categoria: 'Escritura', costo: 0.35, precio: 0.75, stock: 8, stockMinimo: 12, activo: true },
  { id: 3, nombre: 'Resma papel carta', codigo: 'PAP-003', categoria: 'Papel', costo: 4.2, precio: 6.5, stock: 24, stockMinimo: 8, activo: true },
  { id: 4, nombre: 'Lápices de colores', codigo: 'ART-021', categoria: 'Arte', costo: 1.8, precio: 3.25, stock: 16, stockMinimo: 6, activo: true },
  { id: 5, nombre: 'Carpeta manila', codigo: 'ORG-008', categoria: 'Organización', costo: 0.2, precio: 0.5, stock: 5, stockMinimo: 10, activo: true },
  { id: 6, nombre: 'Corrector en cinta', codigo: 'ESC-027', categoria: 'Escritura', costo: 0.8, precio: 1.5, stock: 19, stockMinimo: 5, activo: true },
]

export const ventasIniciales = [
  { id: 101, numero: '#V-0284', cliente: 'María González', fecha: 'Hoy, 10:42 am', metodoPago: 'Efectivo', total: 24.5, detalle: 'Cuaderno profesional, Bolígrafo azul' },
  { id: 102, numero: '#V-0283', cliente: 'Cliente general', fecha: 'Hoy, 10:18 am', metodoPago: 'Tarjeta', total: 12.75, detalle: 'Resma papel carta' },
  { id: 103, numero: '#V-0282', cliente: 'Carlos Méndez', fecha: 'Ayer, 4:32 pm', metodoPago: 'Transferencia', total: 38, detalle: 'Lápices de colores, Cuaderno profesional' },
  { id: 104, numero: '#V-0281', cliente: 'Cliente general', fecha: 'Ayer, 2:05 pm', metodoPago: 'Efectivo', total: 8.5, detalle: 'Carpeta manila, Bolígrafo azul' },
]

export const serviciosIniciales = [
  { id: 201, nombre: 'Impresión a color', cliente: 'Andrea Rojas', cantidad: '12 páginas', fecha: 'Hoy, 11:15 am', total: 6 },
  { id: 202, nombre: 'Ampliación de documento', cliente: 'Cliente general', cantidad: '2 páginas', fecha: 'Hoy, 9:50 am', total: 3 },
  { id: 203, nombre: 'Elaboración de diapositivas', cliente: 'Luis Pérez', cantidad: '10 diapositivas', fecha: 'Ayer, 3:10 pm', total: 18 },
]

export const movimientosIniciales = [
  { id: 301, tipo: 'Ingreso', concepto: 'Venta #V-0284', categoria: 'Venta de productos', fecha: 'Hoy, 10:42 am', total: 24.5 },
  { id: 302, tipo: 'Ingreso', concepto: 'Impresión a color', categoria: 'Servicios', fecha: 'Hoy, 11:15 am', total: 6 },
  { id: 303, tipo: 'Egreso', concepto: 'Reposición de cartuchos', categoria: 'Materiales', fecha: 'Hoy, 9:30 am', total: 32 },
  { id: 304, tipo: 'Ingreso', concepto: 'Venta #V-0283', categoria: 'Venta de productos', fecha: 'Hoy, 10:18 am', total: 12.75 },
]
