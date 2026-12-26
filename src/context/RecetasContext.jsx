import { createContext, useContext, useEffect, useState } from 'react'

const RecetasContext = createContext()
const URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert'

export function RecetasProvider({ children }) {
  const [recetas, setRecetas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function traerRecetas() {
      try {
        const respuesta = await fetch(URL)
        if (!respuesta.ok) throw new Error('No se pudieron cargar las recetas')
        const datos = await respuesta.json()
        setRecetas(
          datos.meals.map((meal) => ({
            id: meal.idMeal,
            titulo: meal.strMeal,
            imagen: meal.strMealThumb,
          }))
        )
      } catch (err) {
        setError(err.message)
      } finally {
        setCargando(false)
      }
    }
    traerRecetas()
  }, [])

  return (
    <RecetasContext.Provider value={{ recetas, setRecetas, cargando, error }}>
      {children}
    </RecetasContext.Provider>
  )
}

export function useRecetas() {
  return useContext(RecetasContext)
}