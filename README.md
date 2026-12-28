# Recetas de postres

Aplicación web hecha con React para explorar y gestionar recetas de postres, usando la API gratuita [TheMealDB](https://www.themealdb.com/api.php).

## Funcionalidades

- Listado y detalle de recetas
- Crear, editar y eliminar recetas
- Favoritos
- Formulario de contacto con validación (Web3Forms)
- Diseño responsive

## Tecnologías

React, JavaScript, Vite, React Router DOM, Bootstrap, CSS y Web3Forms.

## Cómo ejecutarlo

Requiere Node.js 20.19 o superior (o 22.12 o superior) y Git.

```bash
git clone https://github.com/camilarojastic-cmyk/recetas-postres.git
cd recetas-postres
npm install
npm run dev
```

Abrir la dirección que muestra la terminal (normalmente http://localhost:5173).

## Estructura

- `src/pages`: páginas de la aplicación
- `src/components`: componentes reutilizables
- `src/context`: estado compartido de recetas y favoritos

## Aclaraciones

Los cambios y favoritos se guardan solo en el estado de React, por lo que se pierden al recargar la página incluye recetas propias en español; las de la API están en inglés".

## Autora

Camila Abigail Rojas