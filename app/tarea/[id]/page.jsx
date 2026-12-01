
"use client"

import { useParams, useRouter } from "next/navigation"
import { useTareas } from "../../components/TareasProvider"
import Link from "next/link"
import { FiArrowLeft, FiCalendar, FiCheckCircle, FiClock } from "react-icons/fi"

export default function DetalleTarea() {
  const params = useParams()
  const router = useRouter()

  const { tareas } = useTareas()

  const tarea = tareas.find(
    tarea => tarea.id === Number(params.id)
  )

  if (!tarea) {
    return (
      <main className="min-h-screen bg-[#F5F0E6] p-6 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-md text-center">
          <h1 className="text-2xl font-bold text-stone-800 mb-3">
            Tarea no encontrada
          </h1>
          <p className="text-stone-500 mb-5">
            No pudimos encontrar esta tarea.
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-stone-800 text-white px-5 py-3 rounded-xl"
          >
            Volver al tablero
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#F5F0E6] p-6 md:p-10">
      <div className="max-w-3xl mx-auto">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-900 mb-8"
        >
          <FiArrowLeft />
          Volver al tablero
        </Link>

        <article className="bg-white rounded-2xl shadow-lg p-8 border border-stone-200">

          <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-semibold text-stone-500">
              DETALLES DE LA TAREA
            </span>

            {tarea.hecha ? (
              <span className="flex items-center gap-2 text-green-700 bg-green-100 px-3 py-2 rounded-full text-sm font-semibold">
                <FiCheckCircle />
                Completada
              </span>
            ) : (
              <span className="flex items-center gap-2 text-amber-700 bg-amber-100 px-3 py-2 rounded-full text-sm font-semibold">
                <FiClock />
                Pendiente
              </span>
            )}
          </div>

          <h1 className={`text-3xl md:text-4xl font-black text-stone-800 mb-8 ${
            tarea.hecha ? "line-through opacity-50" : ""
          }`}>
            {tarea.titulo}
          </h1>

          <div className="bg-stone-100 rounded-xl p-5">
            <div className="flex items-center gap-3 text-stone-600">
              <FiCalendar size={20} />
              <div>
                <p className="text-xs text-stone-400 font-semibold">
                  FECHA DE CREACIÓN
                </p>
                <p className="font-semibold">
                  {tarea.creada}
                </p>
              </div>
            </div>
          </div>

        </article>
      </div>
    </main>
  )
}
