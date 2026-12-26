import { useRecetas } from '../context/RecetasContext'
import RecetaCard from '../components/RecetaCard'
import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'

export default function Recetas() {
  const { recetas, cargando, error } = useRecetas()

  if (cargando) return <Cargando />
  if (error) return <MensajeError mensaje={error} />

  return (
    <>
      <h1 className="mb-4">Recetas</h1>
      <Link to="/recetas/nueva" className="btn btn-success mb-4">
  Nueva receta
</Link>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
        {recetas.map((receta) => (
          <div className="col" key={receta.id}>
            <RecetaCard receta={receta} />
          </div>
        ))}
      </div>
    </>
  )
}import { Link } from 'react-router-dom'