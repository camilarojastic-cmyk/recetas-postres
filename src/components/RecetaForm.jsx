import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRecetas } from '../context/RecetasContext'

export default function RecetaForm({ receta }) {
  const navigate = useNavigate()
  const { setRecetas } = useRecetas()
  const [datos, setDatos] = useState({
    titulo: receta?.titulo ?? '',
    imagen: receta?.imagen ?? '',
    ingredientes: receta?.ingredientes?.join('\n') ?? '',
    preparacion: receta?.preparacion ?? '',
  })
  const [error, setError] = useState('')

  function cambiar(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  function guardar(e) {
    e.preventDefault()

    if (Object.values(datos).some((valor) => !valor.trim())) {
      setError('Completá todos los campos')
      return
    }
    if (!/^(http|\/recetas\/)/.test(datos.imagen.trim())) {
      setError('La imagen tiene que ser un enlace que empiece con http')
      return
    }

    const nueva = {
      id: receta?.id ?? `local-${Date.now()}`,
      titulo: datos.titulo.trim(),
      imagen: datos.imagen.trim(),
      ingredientes: datos.ingredientes.split('\n').filter((i) => i.trim()),
      preparacion: datos.preparacion.trim(),
    }

    setRecetas((anteriores) =>
      receta
        ? anteriores.map((r) => (r.id === receta.id ? nueva : r))
        : [nueva, ...anteriores]
    )
    navigate(`/recetas/${nueva.id}`)
  }

  return (
    <form onSubmit={guardar} noValidate>
      <h1>{receta ? 'Editar receta' : 'Nueva receta'}</h1>
      {error && <div className="alert alert-danger">{error}</div>}

      <label className="form-label" htmlFor="titulo">Título</label>
      <input className="form-control mb-3" id="titulo" name="titulo"
        value={datos.titulo} onChange={cambiar} />

      <label className="form-label" htmlFor="imagen">Enlace de la imagen</label>
      <input className="form-control mb-3" id="imagen" name="imagen" type="url"
        value={datos.imagen} onChange={cambiar} />

      <label className="form-label" htmlFor="ingredientes">Ingredientes (uno por línea)</label>
      <textarea className="form-control mb-3" id="ingredientes" name="ingredientes" rows="5"
        value={datos.ingredientes} onChange={cambiar} />

      <label className="form-label" htmlFor="preparacion">Preparación</label>
      <textarea className="form-control mb-3" id="preparacion" name="preparacion" rows="6"
        value={datos.preparacion} onChange={cambiar} />

      <button className="btn btn-primary" type="submit">Guardar</button>
    </form>
  )
}