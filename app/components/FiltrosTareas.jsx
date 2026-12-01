
"use client"

const FiltrosTareas = ({ filtroActual, cambiarFiltro }) => {

  const filtros = [
    { id: "todas", texto: "Todas" },
    { id: "pendientes", texto: "Pendientes" },
    { id: "hechas", texto: "Hechas" }
  ]

  return (
    <div className="flex flex-wrap gap-2">
      {filtros.map((filtro) => (
        <button
          key={filtro.id}
          onClick={() => cambiarFiltro(filtro.id)}
          className={`
            px-4 py-2 rounded-full text-sm font-semibold transition
            ${
              filtroActual === filtro.id
                ? "bg-stone-800 text-white shadow-md"
                : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-100"
            }
          `}
        >
          {filtro.texto}
        </button>
      ))}
    </div>
  )
}

export default FiltrosTareas
