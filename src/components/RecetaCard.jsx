import { Link } from 'react-router-dom'

export default function RecetaCard({ receta }) {
  return (
    <div className="card h-100">
      <img src={receta.imagen} className="card-img-top" alt={receta.titulo} />
      <div className="card-body d-flex flex-column">
        <h2 className="card-title h5">{receta.titulo}</h2>
        <Link to={`/recetas/${receta.id}`} className="btn btn-primary mt-auto">
          Ver receta
        </Link>
      </div>
    </div>
  )
}