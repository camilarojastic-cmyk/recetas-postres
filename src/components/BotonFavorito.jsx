import { useRecetas } from '../context/RecetasContext'

export default function BotonFavorito({ id }) {
  const { favoritos, alternarFavorito } = useRecetas()
  const esFavorita = favoritos.includes(id)

  return (
    <button
      type="button"
      className={`btn ${esFavorita ? 'btn-danger' : 'btn-outline-danger'}`}
      onClick={() => alternarFavorito(id)}
    >
      {esFavorita ? '♥ Quitar de favoritos' : '♡ Favorito'}
    </button>
  )
}