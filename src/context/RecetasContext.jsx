import { createContext, useContext, useEffect, useState } from 'react'
import { misRecetas } from '../data/misRecetas'

const RecetasContext = createContext()
const URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert'

export function RecetasProvider({ children }) {
  const [recetas, setRecetas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [favoritos, setFavoritos] = useState([])

  function alternarFavorito(id) {
    setFavoritos((anteriores) =>
      anteriores.includes(id)
        ? anteriores.filter((f) => f !== id)
        : [...anteriores, id]
    )
  }

  useEffect(() => {
    async function traerRecetas() {
      try {
        const respuesta = await fetch(URL)
        if (!respuesta.ok) throw new Error('No se pudieron cargar las recetas')
        const datos = await respuesta.json()
        const recetasApi = datos.meals.map((meal) => ({
          id: meal.idMeal,
          titulo: meal.strMeal,
          imagen: meal.strMealThumb,
        }))
        setRecetas([...misRecetas, ...recetasApi])
      } catch (err) {
        setError(err.message)
      } finally {
        setCargando(false)
      }
    }
    traerRecetas()
  }, [])

  return (
    <RecetasContext.Provider
      value={{ recetas, setRecetas, cargando, error, favoritos, alternarFavorito }}
    >
      {children}
    </RecetasContext.Provider>
  )
}

export function useRecetas() {
  return useContext(RecetasContext)
}