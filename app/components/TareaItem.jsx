"use client"

import Link from "next/link"
import { useTareas } from "./TareasProvider"
import { FiTrash2, FiArrowUpRight } from "react-icons/fi"

const TareaItem = ({ tarea }) => {

  const { alternarTarea, eliminarTarea } = useTareas()

  // Diferentes colores para nuestros post-its
  const colores = [
    "bg-yellow-200 text-yellow-950",
    "bg-pink-200 text-pink-950",
    "bg-blue-200 text-blue-950",
    "bg-green-200 text-green-950",
    "bg-purple-200 text-purple-950"
  ]

  const color = colores[tarea.id % colores.length]

  // Pequeñas rotaciones para dar apariencia de notas reales
  const rotaciones = [
    "rotate-1",
    "-rotate-1",
    "rotate-2",
    "-rotate-2",
    "rotate-0"
  ]

  const rotacion = rotaciones[tarea.id % rotaciones.length]

  return (
    <article
      className={`
        ${color}
        ${rotacion}
        relative
        min-h-52
        p-5
        shadow-md
        flex flex-col
        justify-between
        transition-all
        duration-300
        hover:scale-105
        hover:rotate-0
        hover:shadow-xl
        rounded-sm
      `}
    >

      <div className="flex justify-between items-start">

        <input
          type="checkbox"
          checked={tarea.hecha}
          onChange={() => alternarTarea(tarea.id)}
          className="w-5 h-5 cursor-pointer accent-current"
        />

        <button
          onClick={() => eliminarTarea(tarea.id)}
          className="opacity-60 hover:opacity-100 transition"
          aria-label="Eliminar tarea"
        >
          <FiTrash2 size={19} />
        </button>

      </div>

      <div className="flex-1 py-5">

        <Link href={`/tarea/${tarea.id}`}>

          <h2
            className={`
              text-xl
              font-bold
              break-words
              ${tarea.hecha ? "line-through opacity-50" : ""}
            `}
          >
            {tarea.titulo}
          </h2>

        </Link>

        <p className="text-sm opacity-60 mt-3">
          Creada: {tarea.creada}
        </p>

      </div>

      <div className="flex justify-end">

        <Link
          href={`/tarea/${tarea.id}`}
          className="flex items-center gap-1 text-sm font-semibold hover:underline"
        >
          Ver detalles
          <FiArrowUpRight size={16} />
        </Link>

      </div>

    </article>
  )
}

export default TareaItem