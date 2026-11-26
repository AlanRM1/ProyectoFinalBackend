<<<<<<< HEAD
# Papel & Tinta

Frontend para administrar una librería y papelería: inventario, ventas, servicios, movimientos de caja, reportes y usuarios. Está construido con React y Vite; por ahora utiliza datos de demostración en memoria y no requiere un backend.

## Requisitos

- Node.js y npm

## Iniciar el proyecto

```bash
npm install
npm run dev
```

Para validar la compilación y el estilo:

```bash
npm run build
npm run lint
```

## Módulos disponibles

- **Inicio:** resumen del negocio, actividad y alertas de stock.
- **Inventario:** buscar y filtrar productos, crear y editar registros, y desactivar/reactivar productos (baja lógica).
- **Ventas:** armar una venta, validar existencias, elegir forma de pago y actualizar el inventario.
- **Servicios:** registrar impresiones y otros servicios de la papelería.
- **Ingresos y egresos:** consultar movimientos y registrar gastos.
- **Reportes:** resumen financiero, gráfico de ingresos y desglose de inventario. El botón de impresión permite guardar el reporte como PDF desde el navegador.
- **Usuarios:** vista de equipo y formulario de invitación de demostración.

Los cambios realizados durante una sesión no se guardan al recargar la página. Los datos iniciales están en `src/datos/datosIniciales.js`; las pantallas y componentes están organizados en `src/pages` y `src/components`. Al integrar el backend se reemplazarán estos datos locales por llamadas a la API y autenticación real.
=======
# ProyectoFinalBackend
>>>>>>> 73348c3b329d9666a3df1dab68dbaf6238384aa2
