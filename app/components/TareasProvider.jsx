"use client"

import { createContext, useContext, useState, useEffect } from "react"

const TareasContext = createContext()

export const TareasProvider = ({ children }) => {
  const [tareas, setTareas] = useState([])
  const [cargando, setCargando] = useState(true)

  // Recuperar tareas guardadas al iniciar la aplicación
  useEffect(() => {
    const tareasGuardadas = localStorage.getItem("mis-tareas")

    if (tareasGuardadas) {
      setTareas(JSON.parse(tareasGuardadas))
    }

    setCargando(false)
  }, [])

  // Guardar tareas cada vez que cambien
  useEffect(() => {
    if (!cargando) {
      localStorage.setItem("mis-tareas", JSON.stringify(tareas))
    }
  }, [tareas, cargando])

  const agregarTarea = (titulo) => {
    const nueva = {
      id: Date.now(),
      titulo: titulo,
      hecha: false,
      creada: new Date().toLocaleDateString("es-CR")
    }

    setTareas([...tareas, nueva])
  }

  const alternarTarea = (id) => {
    setTareas(tareas.map(tarea =>
      tarea.id === id
        ? { ...tarea, hecha: !tarea.hecha }
        : tarea
    ))
  }

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id))
  }

  return (
    <TareasContext.Provider
      value={{ tareas, agregarTarea, alternarTarea, eliminarTarea }}
    >
      {children}
    </TareasContext.Provider>
  )
}

export const useTareas = () => useContext(TareasContext)
