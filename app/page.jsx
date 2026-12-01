
import FormularioTarea from "./components/FormularioTarea"
import ListaTareas from "./components/ListaTareas"
import { FiStar } from "react-icons/fi"

export default function Home() {

  return (
    <main className="min-h-screen bg-[#F5F0E6] p-6 md:p-10">

      <div className="max-w-6xl mx-auto flex flex-col gap-8">

        <header className="text-center py-6">

          <div className="flex justify-center items-center gap-3 mb-3">

            <FiStar className="text-amber-500" size={28} />

            <h1 className="text-4xl md:text-5xl font-black text-stone-800">
              Mis Tareas
            </h1>

            <FiStar className="text-amber-500" size={28} />

          </div>

          <p className="text-stone-500 text-lg">
            Un espacio para organizar tus ideas y objetivos.
          </p>

          <p className="text-stone-400 text-sm mt-2">
            Escribe, organiza y cumple tus pendientes.
          </p>

        </header>

        <FormularioTarea />

        <section className="flex flex-col gap-5">

          <div>
            <h2 className="text-2xl font-bold text-stone-800">
              Mi tablero de notas
            </h2>

            <p className="text-stone-500 text-sm mt-1">
              Tus ideas, siempre a la vista.
            </p>
          </div>

          <ListaTareas />

        </section>

        <footer className="text-center text-stone-400 text-sm py-6">
          Hecho con creatividad y un poquito de café ☕
        </footer>

      </div>

    </main>
  )
}
