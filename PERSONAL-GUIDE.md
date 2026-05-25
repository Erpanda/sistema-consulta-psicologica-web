DESARROLLO DE LA PAGINA WEB:

Paso 1 — Crear el proyecto con directorio de "Escritorio":
    - cd C:\Users\Frank\Desktop

PASO 2: Crear proyecto con Vite y React:
    - npm create vite@latest consultora-psicologica -- --template react

PASO 3: Instalado y creado el proyecto, ingresamos a su carpeta:
    - cd consultora-psicologica

PASO 4: Instalar las dependencias base:
    - npm install

Paso 2.1 — Instalación de librerias necesarias:
    - npm install @supabase/supabase-js react-router-dom react-hook-form zod @hookform/resolvers

    DICCIONARIO DE LIBRERIAS:
    - @supabase/supabase-js — el cliente oficial de Supabase: base de datos, autenticación, notificaciones en tiempo real.
    - react-router-dom — le da a tu app la capacidad de tener múltiples páginas y navegar entre ellas sin recargar el navegador.
    - react-hook-form — maneja los formularios de manera eficiente. Registro, inicio de sesión, solicitud de cita, todo eso es un formulario.
    - zod — define las reglas de validación de datos. Por ejemplo, que el correo tenga formato válido, que el teléfono sea solo números, que ningún campo quede vacío. Es el guardián de los datos antes de enviarlos.
    - @hookform/resolvers — simplemente conecta zod con react-hook-form. Sin él, los dos anteriores no se hablan entre sí.

PASO 3: CREACIÓN DE LAS CARPETAS DEL PROYECTO

    - mkdir src\pages
    - mkdir src\components
    - mkdir src\layouts
    - mkdir src\lib
    - mkdir src\hooks
    - mkdir src\context

    DICCIONARIO DE CARPETAS:

    - layouts —> la estructura visual que envuelve las páginas. NavBar, Footer, siders, paneles, etc.
    - lib —> configuraciones y conexiones externas. Aquí vivirá la conexión con Supabase y más adelante la de Resend o Twilio.
    - hooks —> lógica reutilizable. Por ejemplo, un hook que verifica si el usuario está autenticado, o uno que trae los bloques horarios disponibles.
    - context —> el estado global de la app. La sesión del usuario autenticado, por ejemplo, que necesita estar disponible en todas las páginas sin pasarlo de componente en componente.

PASO 4: CREAMOS EL ARCHVIO .ENV E INTRODUCIMOS LAS CLAVES (API KEY) DE SUPABASE

    - ehco. > .env
    - En el archivo .env:
        - VITE_SUPABASE_URL=https://xxxxxxxxxxx.supabase.co
        - VITE_SUPABASE_ANON_KEY=eyJxxxxxxxxxx...

    
PASO 5: INPLEMENTAMOS LA CONEXION CON SUPABASE: ./lib/supabase.js

=> CODE:
    import { createClient } from '@supabase/supabase-js'

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

    export const supabase = createClient(supabaseUrl, supabaseAnonKey)

PASO 6: INTACION DE ESTILOS TAILWIND CSS:
    - npm install tailwindcss @tailwindcss/vite

    Inplementamos la libreria TAILWIND en el proyecto: vite.config.js

    => CODE - Reemplazamos el contenido por:

        import { defineConfig } from 'vite'
        import react from '@vitejs/plugin-react'
        import tailwindcss from '@tailwindcss/vite'

        export default defineConfig({
        plugins: [
            react(),
            tailwindcss(),
        ],
        })

    Incorporamos la libreria: ./src/index.css
        - @import "tailwindcss";

=> CONSTRUCCION INICIAL:
    - Proyecto React con Vite creado y ejecutado (prueba)
    - Instalación de librerias
    - Supabase conectado mediante clases (.env/config)
    - Tailwind configurado
    - Estructura de carpetas lista

=====================================================================

=> CREACIÓN DE LA BASE DE DATOS:
    - Ubicado en el arhcivo ./db-squema.sql

=====================================================================

=> REFINICIÓN DE RUTAS: .src/App.jsx

- CODE:

    import { BrowserRouter, Routes, Route } from 'react-router-dom'

    function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<div>Página de inicio</div>} />
                <Route path="/login" element={<div>Login paciente</div>} />
                <Route path="/registro" element={<div>Registro paciente</div>} />
                <Route path="/dashboard" element={<div>Dashboard paciente</div>} />
                <Route path="/admin" element={<div>Panel admin</div>} />
                <Route path="/admin/login" element={<div>Login admin</div>} />
            </Routes>
        </BrowserRouter>
    )
    }

    export default App

