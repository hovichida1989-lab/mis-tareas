
"use client"

import { useState } from "react"
import { useTareas } from "./TareasProvider"
import TareaItem from "./TareaItem"
import FiltrosTareas from "./FiltrosTareas"

const ListaTareas = () => {
  const { tareas } = useTareas()

  const [filtro, setFiltro] = useState("todas")

  const pendientes = tareas.filter(
    tarea => !tarea.hecha
  ).length

  const tareasFiltradas = tareas.filter(tarea => {
    if (filtro === "pendientes") return !tarea.hecha
    if (filtro === "hechas") return tarea.hecha
    return true
  })

  return (
    <div className="flex flex-col gap-5">

      {/* Contador */}
      <p className="text-lg font-semibold text-stone-700">
        {pendientes} pendientes de {tareas.length}
      </p>

      {/* Filtros */}
      <FiltrosTareas
        filtroActual={filtro}
        cambiarFiltro={setFiltro}
      />

      {/* Lista de tareas */}
      {tareasFiltradas.length === 0 ? (
        <p className="text-stone-500">
          {tareas.length === 0
            ? "No tienes tareas todavía."
            : "No hay tareas en esta categoría."}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tareasFiltradas.map(tarea => (
            <TareaItem
              key={tarea.id}
              tarea={tarea}
            />
          ))}
        </div>
      )}

    </div>
  )
}

export default ListaTareas
