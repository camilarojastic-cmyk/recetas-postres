import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Inicio from './pages/Inicio'
import Recetas from './pages/Recetas'
import DetalleReceta from './pages/DetalleReceta'
import FormularioReceta from './pages/FormularioReceta'
import Favoritos from './pages/Favoritos'
import Contacto from './pages/Contacto'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/recetas" element={<Recetas />} />
          <Route path="/recetas/nueva" element={<FormularioReceta />} />
          <Route path="/recetas/:id" element={<DetalleReceta />} />
          <Route path="/recetas/:id/editar" element={<FormularioReceta />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>
    </>
  )
}