
"use client"

import { useState } from "react"
import { useTareas } from "./TareasProvider"
import { FiPlus, FiEdit3 } from "react-icons/fi"

const FormularioTarea = () => {

  const [texto, setTexto] = useState("")
  const { agregarTarea } = useTareas()

  const manejarAgregar = (e) => {
    e.preventDefault()

    if (texto.trim() === "") return

    agregarTarea(texto.trim())
    setTexto("")
  }

  return (
    <form
      onSubmit={manejarAgregar}
      className="bg-white p-5 rounded-2xl shadow-sm border border-stone-200"
    >

      <label className="flex items-center gap-2 font-semibold text-stone-700 mb-3">
        <FiEdit3 size={20} />
        ¿Qué tienes pendiente?
      </label>

      <div className="flex gap-2">

        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escribe una nueva tarea..."
          className="flex-1 min-w-0 px-4 py-3 rounded-xl bg-stone-100 border border-stone-200 text-stone-800 placeholder:text-stone-400 outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-400 transition"
        />

        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-5 py-3 bg-stone-800 text-white rounded-xl font-semibold hover:bg-stone-700 active:scale-95 transition"
        >
          <FiPlus size={20} />
          Agregar
        </button>

      </div>

      <p className="text-xs text-stone-400 mt-3">
        ¡Una tarea a la vez, un objetivo a la vez!
      </p>

    </form>
  )
}

export default FormularioTarea
