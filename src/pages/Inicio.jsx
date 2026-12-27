import { Link } from 'react-router-dom'
import { useRecetas } from '../context/RecetasContext'
import ListaRecetas from '../components/ListaRecetas'
import Cargando from '../components/Cargando'
import MensajeError from '../components/MensajeError'

export default function Inicio() {
  const { recetas, cargando, error } = useRecetas()

  return (
    <>
      <section className="text-center bg-body-tertiary rounded p-5 mb-4">
        <h1>Recetas de postres</h1>
        <p className="lead">Descubrí postres, guardá tus favoritos y sumá tus recetas.</p>
        <Link to="/recetas" className="btn btn-primary me-2 mb-2">
          Ver recetas
        </Link>
        <Link to="/recetas/nueva" className="btn btn-success mb-2">
          Nueva receta
        </Link>
      </section>

      <h2 className="mb-4">Destacados</h2>
      {cargando && <Cargando />}
      {error && <MensajeError mensaje={error} />}
      <ListaRecetas recetas={recetas.slice(0, 4)} />
    </>
  )
}