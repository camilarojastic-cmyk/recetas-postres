import RecetaCard from './RecetaCard'

export default function ListaRecetas({ recetas }) {
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
      {recetas.map((receta) => (
        <div className="col" key={receta.id}>
          <RecetaCard receta={receta} />
        </div>
      ))}
    </div>
  )
}