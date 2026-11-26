import { useMemo, useState } from 'react'
import Icono from '../components/Icono.jsx'

const moneda = (valor) => `Bs. ${valor.toFixed(2)}`

function Reportes({ ventas, servicios, movimientos, productos }) {
  const [periodo, setPeriodo] = useState('Esta semana')
  const ingresosVentas = ventas.reduce((suma, venta) => suma + venta.total, 0)
  const ingresosServicios = servicios.reduce((suma, servicio) => suma + servicio.total, 0)
  const ingresos = ingresosVentas + ingresosServicios
  const egresos = movimientos.filter((movimiento) => movimiento.tipo === 'Egreso').reduce((suma, movimiento) => suma + movimiento.total, 0)
  const ganancias = ingresos - egresos
  const barras = useMemo(() => periodo === 'Este mes'
    ? [['1–5', 44], ['6–10', 62], ['11–15', 48], ['16–20', 83], ['21–25', 68], ['26–30', 36]]
    : [['Lun', 42], ['Mar', 67], ['Mié', 51], ['Jue', 85], ['Vie', 61], ['Sáb', 94], ['Dom', 36]], [periodo])

  const imprimirReporte = () => window.print()

  return (
    <>
      <div className="barra-reportes"><div className="reporte-periodo"><Icono nombre="reloj" tamano={16} /><select value={periodo} onChange={(evento) => setPeriodo(evento.target.value)} aria-label="Periodo del reporte"><option>Esta semana</option><option>Este mes</option></select></div><button type="button" className="boton boton-linea" onClick={imprimirReporte}><Icono nombre="imprimir" tamano={16} /> Imprimir / Guardar PDF</button></div>
      <section className="tarjetas-inventario tarjetas-reportes">
        <article className="tarjeta-inv"><span className="inv-icono inv-verde"><Icono nombre="movimientos" /></span><div><span>Ingresos totales</span><strong>{moneda(ingresos)}</strong></div><span className="variacion-reporte">↑ 12.8%</span></article>
        <article className="tarjeta-inv"><span className="inv-icono inv-coral"><Icono nombre="movimientos" /></span><div><span>Egresos totales</span><strong>{moneda(egresos)}</strong></div><span className="variacion-reporte variacion-neutra">Del período</span></article>
        <article className="tarjeta-inv"><span className="inv-icono inv-violeta"><Icono nombre="reportes" /></span><div><span>Ganancia neta</span><strong>{moneda(ganancias)}</strong></div><span className="variacion-reporte">↑ 9.4%</span></article>
        <article className="tarjeta-inv"><span className="inv-icono inv-ambar"><Icono nombre="ventas" /></span><div><span>Ventas realizadas</span><strong>{ventas.length}</strong></div><span className="variacion-reporte variacion-neutra">Este período</span></article>
      </section>
      <div className="rejilla-reportes">
        <section className="panel panel-grafico-reporte">
          <div className="encabezado-panel"><div><h3>Ingresos y ganancias</h3><p>Comparativa de rendimiento por período.</p></div><div className="leyenda-grafico"><span><i className="leyenda-ingresos" />Ingresos</span><span><i className="leyenda-ganancias" />Ganancias</span></div></div>
          <div className="grafico-ventas grafico-reporte"><div className="eje-grafico"><span>Bs. 500</span><span>Bs. 375</span><span>Bs. 250</span><span>Bs. 125</span><span>Bs. 0</span></div><div className="barras-grafico">{barras.map(([etiqueta, altura]) => <div className="columna-grafico columna-doble" key={etiqueta}><div className="barra-pista"><span className="barra barra-reportes-ingreso" style={{ height: `${altura}%` }} /><span className="barra barra-reportes-ganancia" style={{ height: `${Math.max(altura - 28, 12)}%` }} /></div><span className="etiqueta-dia">{etiqueta}</span></div>)}</div></div>
        </section>
        <section className="panel panel-desglose">
          <div className="encabezado-panel"><div><h3>Origen de ingresos</h3><p>Cómo se distribuyeron tus ingresos.</p></div></div>
          <div className="desglose-total"><strong>{moneda(ingresos)}</strong><span>Ingresos combinados</span></div>
          <div className="desglose-fila"><div><i className="punto-lila" /><span>Ventas de productos</span></div><strong>{moneda(ingresosVentas)}</strong></div>
          <div className="barra-progreso progreso-desglose"><span style={{ width: `${ingresos ? ingresosVentas / ingresos * 100 : 0}%` }} /></div>
          <div className="desglose-fila"><div><i className="punto-amarillo" /><span>Servicios e impresiones</span></div><strong>{moneda(ingresosServicios)}</strong></div>
          <div className="barra-progreso progreso-desglose progreso-amarillo"><span style={{ width: `${ingresos ? ingresosServicios / ingresos * 100 : 0}%` }} /></div>
          <div className="nota-reporte"><span>✦</span><p>Los ingresos por servicios representan <strong>{ingresos ? Math.round(ingresosServicios / ingresos * 100) : 0}%</strong> de tus ingresos totales.</p></div>
        </section>
      </div>
      <section className="panel panel-resumen-inventario"><div className="encabezado-panel"><div><h3>Resumen de inventario</h3><p>Valor actual y alertas de tus productos.</p></div></div>
        <div className="resumen-inv-reportes">
          <div><span>Productos en catálogo</span><strong>{productos.length}</strong></div>
          <div><span>Unidades disponibles</span><strong>{productos.reduce((suma, producto) => suma + producto.stock, 0)}</strong></div>
          <div><span>Valor de adquisición</span><strong>{moneda(productos.reduce((suma, producto) => suma + producto.stock * producto.costo, 0))}</strong></div>
          <div><span>Productos con stock bajo</span><strong className="valor-alerta">{productos.filter((producto) => producto.stock <= producto.stockMinimo).length}</strong></div>
        </div>
      </section>
    </>
  )
}

export default Reportes
