import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useRecetas } from '../context/RecetasContext'
import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'
import BotonFavorito from '../components/BotonFavorito'

const URL = 'https://www.themealdb.com/api/json/v1/1/lookup.php?i='

export default function DetalleReceta() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { recetas, setRecetas, cargando, error } = useRecetas()
  const [errorDetalle, setErrorDetalle] = useState(null)
  const receta = recetas.find((r) => r.id === id)

  useEffect(() => {
    // Si ya tiene preparación, no la volvemos a pedir
    if (!receta || receta.preparacion !== undefined) return

    async function traerDetalle() {
      try {
        const respuesta = await fetch(URL + id)
        if (!respuesta.ok) throw new Error('No se pudo cargar la receta')
        const datos = await respuesta.json()
        const meal = datos.meals[0]

        const ingredientes = []
        for (let i = 1; i <= 20; i++) {
          const nombre = meal[`strIngredient${i}`]
          if (nombre?.trim()) {
            ingredientes.push(`${meal[`strMeasure${i}`] ?? ''} ${nombre}`.trim())
          }
        }

        setRecetas((anteriores) =>
          anteriores.map((r) =>
            r.id === id
              ? { ...r, ingredientes, preparacion: meal.strInstructions ?? '' }
              : r
          )
        )
      } catch (err) {
        setErrorDetalle(err.message)
      }
    }
    traerDetalle()
  }, [id, receta, setRecetas])

  function eliminar() {
    if (!window.confirm(`¿Eliminar "${receta.titulo}"?`)) return
    setRecetas((anteriores) => anteriores.filter((r) => r.id !== id))
    navigate('/recetas')
  }

  if (cargando) return <Cargando />
  if (error) return <MensajeError mensaje={error} />
  if (!receta) return <MensajeError mensaje="Receta no encontrada" />
  if (errorDetalle) return <MensajeError mensaje={errorDetalle} />
  if (receta.preparacion === undefined) return <Cargando />

  return (
    <div className="row g-4">
      <div className="col-md-5">
        <img src={receta.imagen} alt={receta.titulo} className="img-fluid rounded" />
      </div>
      <div className="col-md-7">
        <h1>{receta.titulo}</h1>

        <h2 className="h4 mt-4">Ingredientes</h2>
        <ul>
          {receta.ingredientes.map((ingrediente, i) => (
            <li key={i}>{ingrediente}</li>
          ))}
        </ul>

        <h2 className="h4 mt-4">Preparación</h2>
        <p style={{ whiteSpace: 'pre-line' }}>{receta.preparacion}</p>

        <Link to={`/recetas/${id}/editar`} className="btn btn-warning me-2">
          Editar
        </Link>
        <button className="btn btn-danger" onClick={eliminar}>
          Eliminar
        </button>
        <div className="mt-3">
          <BotonFavorito id={id} />
        </div>
      </div>
    </div>
  )
}