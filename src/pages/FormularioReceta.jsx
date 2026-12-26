import { Navigate, useParams } from 'react-router-dom'
import { useRecetas } from '../context/RecetasContext'
import RecetaForm from '../components/RecetaForm'
import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'

export default function FormularioReceta() {
  const { id } = useParams()
  const { recetas, cargando } = useRecetas()
  const receta = recetas.find((r) => r.id === id)

  if (cargando) return <Cargando />
  if (id && !receta) return <MensajeError mensaje="Receta no encontrada" />
  // Para editar, primero tiene que estar cargado el detalle
  if (id && receta.preparacion === undefined) {
    return <Navigate to={`/recetas/${id}`} replace />
  }

  return <RecetaForm key={id ?? 'nueva'} receta={receta} />
}