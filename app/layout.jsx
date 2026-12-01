
import "./globals.css"
import { TareasProvider } from "./components/TareasProvider"

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <TareasProvider>
          {children}
        </TareasProvider>
      </body>
    </html>
  )
}