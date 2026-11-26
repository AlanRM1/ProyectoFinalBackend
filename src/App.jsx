import { useMemo, useState } from 'react'
import BarraLateral from './components/BarraLateral.jsx'
import Cabecera from './components/Cabecera.jsx'
import Inicio from './pages/Inicio.jsx'
import Inventario from './pages/Inventario.jsx'
import Ventas from './pages/Ventas.jsx'
import Servicios from './pages/Servicios.jsx'
import Movimientos from './pages/Movimientos.jsx'
import Reportes from './pages/Reportes.jsx'
import Usuarios from './pages/Usuarios.jsx'
import { productosIniciales, ventasIniciales, serviciosIniciales, movimientosIniciales } from './datos/datosIniciales.js'
import './App.css'

const titulos = {
  inicio: ['Panel principal', 'Aquí tienes el resumen de tu negocio hoy.'],
  inventario: ['Productos e inventario', 'Administra tu catálogo y mantén el stock bajo control.'],
  ventas: ['Punto de venta', 'Registra una venta y actualiza tu inventario al instante.'],
  servicios: ['Servicios e impresiones', 'Registra impresiones y otros servicios de tu papelería.'],
  movimientos: ['Ingresos y egresos', 'Consulta y registra los movimientos de caja.'],
  reportes: ['Reportes y estadísticas', 'Una vista clara del rendimiento de tu negocio.'],
  usuarios: ['Usuarios y equipo', 'Gestiona los perfiles que tienen acceso al sistema.'],
}

function App() {
  const [seccion, setSeccion] = useState('inicio')
  const [productos, setProductos] = useState(productosIniciales)
  const [ventas, setVentas] = useState(ventasIniciales)
  const [servicios, setServicios] = useState(serviciosIniciales)
  const [movimientos, setMovimientos] = useState(movimientosIniciales)
  const activos = useMemo(() => productos.filter((producto) => producto.activo), [productos])
  const resumen = useMemo(() => ({
    ingresos: [...ventas, ...servicios].reduce((total, registro) => total + registro.total, 0),
    ventasHoy: ventas.length,
    productosActivos: activos.length,
    stockBajo: activos.filter((producto) => producto.stock <= producto.stockMinimo).length,
  }), [ventas, servicios, activos])

  const registrarVenta = (venta, items) => {
    setVentas((actuales) => [venta, ...actuales])
    setProductos((actuales) => actuales.map((producto) => {
      const item = items.find((linea) => linea.productoId === producto.id)
      return item ? { ...producto, stock: producto.stock - item.cantidad } : producto
    }))
    setMovimientos((actuales) => [{
      id: Date.now(),
      tipo: 'Ingreso',
      concepto: `Venta ${venta.numero}`,
      categoria: 'Venta de productos',
      fecha: venta.fecha,
      total: venta.total,
    }, ...actuales])
  }

  const registrarServicio = (servicio) => {
    setServicios((actuales) => [servicio, ...actuales])
    setMovimientos((actuales) => [{
      id: Date.now(),
      tipo: 'Ingreso',
      concepto: servicio.nombre,
      categoria: 'Servicios',
      fecha: servicio.fecha,
      total: servicio.total,
    }, ...actuales])
  }

  const registrarMovimiento = (movimiento) => setMovimientos((actuales) => [movimiento, ...actuales])
  const titulo = titulos[seccion]

  return (
    <div className="aplicacion">
      <BarraLateral seccionActiva={seccion} alNavegar={setSeccion} alertasStock={resumen.stockBajo} />
      <main className="contenido-principal">
        <Cabecera titulo={titulo[0]} descripcion={titulo[1]} />
        <div className="contenido-pagina">
          {seccion === 'inicio' && <Inicio resumen={resumen} productos={activos} ventas={ventas} servicios={servicios} alNavegar={setSeccion} />}
          {seccion === 'inventario' && <Inventario productos={productos} alCambiarProductos={setProductos} />}
          {seccion === 'ventas' && <Ventas productos={activos} ventas={ventas} alRegistrarVenta={registrarVenta} />}
          {seccion === 'servicios' && <Servicios servicios={servicios} alRegistrarServicio={registrarServicio} />}
          {seccion === 'movimientos' && <Movimientos movimientos={movimientos} alRegistrarMovimiento={registrarMovimiento} />}
          {seccion === 'reportes' && <Reportes ventas={ventas} servicios={servicios} movimientos={movimientos} productos={activos} />}
          {seccion === 'usuarios' && <Usuarios />}
        </div>
        <footer className="pie-pagina"><span>© 2026 LibreriaTotal</span><span>Sistema de ventas para librería</span></footer>
      </main>
    </div>
  )
}

export default App
