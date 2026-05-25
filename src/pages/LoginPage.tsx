import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useNavigate, Link } from 'react-router-dom'

function LoginPage() {
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const navigate = useNavigate()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError('Correo o contraseña incorrectos')
      setLoading(false)
      return
    }

    navigate('/')
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0F172A] font-sans antialiased">
      <div className='grid grid-cols-2 w-auto items-center'>
        <img src="/login-img.png" alt="login-img" />
        <div>
          <header className="w-full max-lg pt-8 px-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-md text-gray-50 font-medium"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
              Volver al inicio
            </Link>
          </header>

          <main className="flex flex-col w-full max-w-lg px-6 pb-12 pt-4">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60">
              <div className="mb-8 text-center sm:text-left">
                <h1 className="mb-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                  Iniciar sesión
                </h1>
                <p className="text-sm text-[#0F172A]/60">
                  ¡Ingresa tu correo y contraseña para acceder!
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="email" className="block mb-2 text-sm font-semibold text-[#0F172A]">
                    Correo electrónico <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="info@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#0F172A] focus:bg-white focus:ring-4 focus:ring-[#0F172A]/5"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block mb-2 text-sm font-semibold text-[#0F172A]">
                    Contraseña <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Ingresa tu contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#0F172A] focus:bg-white focus:ring-4 focus:ring-[#0F172A]/5"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0F172A] transition-colors focus:outline-none"
                    >
                      {showPassword ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="p-3.5 text-sm font-medium text-red-600 bg-red-50 rounded-xl border border-red-100">
                    {error}
                  </div>
                )}

                <div className="flex items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-2.5">
                    <input
                      id="remember"
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-300 text-[#0F172A] focus:ring-[#0F172A]/30 accent-[#0F172A]"
                    />
                    <label htmlFor="remember" className="block text-sm text-[#0F172A]/70 select-none">
                      Mantener sesión
                    </label>
                  </div>
                  <Link
                    to="/reset-password"
                    className="text-sm font-semibold text-[#0F172A]/80 hover:text-[#0F172A] hover:underline"
                  >
                    ¿La olvidaste?
                  </Link>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-3 px-4 rounded-xl bg-[#38BDF8] text-[#0F172A] text-sm font-bold hover:bg-[#299aca] active:scale-[0.99] transition-all focus:outline-none focus:ring-4 focus:ring-[#38BDF8]/30 disabled:opacity-50 disabled:pointer-events-none"
                  >
                    {loading ? 'Ingresando...' : 'Ingresar'}
                  </button>
                </div>
              </form>

              <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-sm text-[#0F172A]/60">
                  ¿No tienes cuenta?{' '}
                  <Link to="/register" className="text-[#0F172A] font-bold hover:underline">
                    Regístrate aquí
                  </Link>
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default LoginPage;