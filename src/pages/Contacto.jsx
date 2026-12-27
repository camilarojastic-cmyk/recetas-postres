import { useState } from 'react'

const CLAVE = '1737c323-8885-4ac9-a4f6-1fb180be6b67'
const vacio = { name: '', email: '', message: '' }

export default function Contacto() {
  const [datos, setDatos] = useState(vacio)
  const [estado, setEstado] = useState({ tipo: '', texto: '' })
  const [enviando, setEnviando] = useState(false)

  function cambiar(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  function validar() {
    if (!datos.name.trim() || !datos.email.trim() || !datos.message.trim()) {
      return 'Completá todos los campos'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email)) {
      return 'Ingresá un correo válido'
    }
    return ''
  }

  async function enviar(e) {
    e.preventDefault()
    const problema = validar()
    if (problema) {
      setEstado({ tipo: 'danger', texto: problema })
      return
    }

    setEnviando(true)
    setEstado({ tipo: '', texto: '' })
    try {
      const respuesta = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: CLAVE, ...datos }),
      })
      const resultado = await respuesta.json()
      if (!resultado.success) throw new Error()
      setEstado({ tipo: 'success', texto: '¡Mensaje enviado correctamente!' })
      setDatos(vacio)
    } catch {
      setEstado({ tipo: 'danger', texto: 'No se pudo enviar. Probá de nuevo.' })
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={enviar} noValidate className="col-md-6 mx-auto">
      <h1>Contacto</h1>
      {estado.texto && <div className={`alert alert-${estado.tipo}`}>{estado.texto}</div>}

      <label className="form-label" htmlFor="name">Nombre</label>
      <input className="form-control mb-3" id="name" name="name"
        value={datos.name} onChange={cambiar} />

      <label className="form-label" htmlFor="email">Correo electrónico</label>
      <input className="form-control mb-3" id="email" name="email" type="email"
        value={datos.email} onChange={cambiar} />

      <label className="form-label" htmlFor="message">Mensaje</label>
      <textarea className="form-control mb-3" id="message" name="message" rows="5"
        value={datos.message} onChange={cambiar} />

      <button className="btn btn-primary" type="submit" disabled={enviando}>
        {enviando ? 'Enviando...' : 'Enviar'}
      </button>
    </form>
  )
}