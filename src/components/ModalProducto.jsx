import { useEffect, useState } from 'react'
import Icono from './Icono.jsx'

const formularioVacio = { nombre: '', codigo: '', categoria: 'Escritura', costo: '', precio: '', stock: '', stockMinimo: '5' }

function ModalProducto({ producto, alCerrar, alGuardar }) {
  const [formulario, setFormulario] = useState(producto ? { ...producto } : formularioVacio)
  const [error, setError] = useState('')

  useEffect(() => {
    const alPresionarEscape = (evento) => { if (evento.key === 'Escape') alCerrar() }
    window.addEventListener('keydown', alPresionarEscape)
    return () => window.removeEventListener('keydown', alPresionarEscape)
  }, [alCerrar])

  const actualizar = (evento) => setFormulario((actual) => ({ ...actual, [evento.target.name]: evento.target.value }))

  const guardar = (evento) => {
    evento.preventDefault()
    const { nombre, codigo, costo, precio, stock, stockMinimo } = formulario
    if (!nombre.trim() || !codigo.trim() || [costo, precio, stock, stockMinimo].some((valor) => valor === '' || Number(valor) < 0)) {
      setError('Completa todos los campos con valores válidos.')
      return
    }
    alGuardar({
      ...formulario,
      nombre: nombre.trim(),
      codigo: codigo.trim().toUpperCase(),
      costo: Number(costo),
      precio: Number(precio),
      stock: Number(stock),
      stockMinimo: Number(stockMinimo),
    })
  }

  return (
    <div className="fondo-modal" onMouseDown={(evento) => { if (evento.target === evento.currentTarget) alCerrar() }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-producto">
        <div className="encabezado-modal">
          <div><span className="sobretitulo">CATÁLOGO</span><h2 id="titulo-modal-producto">{producto ? 'Editar producto' : 'Nuevo producto'}</h2><p>Completa la información del producto.</p></div>
          <button type="button" className="boton-icono" onClick={alCerrar} aria-label="Cerrar"><Icono nombre="cerrar" /></button>
        </div>
        <form onSubmit={guardar}>
          <div className="campos-modal">
            <label className="campo campo-ancho">Nombre del producto<input name="nombre" value={formulario.nombre} onChange={actualizar} placeholder="Ej. Cuaderno universitario" autoFocus required /></label>
            <label className="campo">Código<input name="codigo" value={formulario.codigo} onChange={actualizar} placeholder="Ej. CUA-001" required /></label>
            <label className="campo">Categoría<select name="categoria" value={formulario.categoria} onChange={actualizar}><option>Escritura</option><option>Cuadernos</option><option>Papel</option><option>Arte</option><option>Organización</option><option>Otros</option></select></label>
            <label className="campo">Costo de adquisición<input type="number" min="0" step="0.01" name="costo" value={formulario.costo} onChange={actualizar} placeholder="Bs. 0.00" required /></label>
            <label className="campo">Precio de venta<input type="number" min="0" step="0.01" name="precio" value={formulario.precio} onChange={actualizar} placeholder="Bs. 0.00" required /></label>
            <label className="campo">Existencias<input type="number" min="0" step="1" name="stock" value={formulario.stock} onChange={actualizar} placeholder="0" required /></label>
            <label className="campo">Alerta de stock bajo<input type="number" min="0" step="1" name="stockMinimo" value={formulario.stockMinimo} onChange={actualizar} placeholder="5" required /></label>
          </div>
          {error && <p className="mensaje-error" role="alert">{error}</p>}
          <div className="acciones-modal"><button type="button" className="boton boton-secundario" onClick={alCerrar}>Cancelar</button><button type="submit" className="boton boton-primario">{producto ? 'Guardar cambios' : 'Agregar producto'}</button></div>
        </form>
      </section>
    </div>
  )
}

export default ModalProducto
