import { useState, ChangeEvent, FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate, Link } from 'react-router-dom';

interface FormData {
  nombre: string;
  apellido: string;
  dni: string;
  telefono: string;
  email: string;
  password: string;
}

function RegisterPage() {
  // --- ESTADO Y LÓGICA ---
  const [form, setForm] = useState<FormData>({
    nombre: '',
    apellido: '',
    dni: '',
    telefono: '',
    email: '',
    password: '',
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const navigate = useNavigate();

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError(null);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    if (!data.user) {
      setError('No se pudo crear el usuario');
      setLoading(false);
      return;
    }

    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: data.user.id,
        nombre: form.nombre,
        apellido: form.apellido,
        dni: form.dni,
        telefono: form.telefono,
      });

    if (profileError) {
      setError('Error al guardar los datos del perfil');
      setLoading(false);
      return;
    }

    navigate('/');
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0F172A] font-sans antialiased">
      <div className="grid grid-cols-2 w-auto items-center">
        <div>
          {/* Botón superior de navegación */}
          <header className="w-full max-w-xl pt-8 mx-auto px-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-md text-gray-50 font-medium"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>

              Volver al inicio
            </Link>
          </header>

          {/* Contenedor centralizado */}
          <main className="flex flex-col w-full max-w-xl px-6 pb-12 pt-4">
            {/* Tarjeta contenedora */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60">
              {/* Encabezado */}
              <div className="mb-8 text-center sm:text-left">
                <h1 className="mb-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                  Crear cuenta
                </h1>

                <p className="text-sm text-[#0F172A]/60">
                  ¡Regístrate para comenzar a gestionar tu perfil!
                </p>
              </div>

              {/* Formulario */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  {/* Nombre */}
                  <div>
                    <label
                      htmlFor="nombre"
                      className="block mb-2 text-sm font-semibold text-[#0F172A]"
                    >
                      Nombre(s) <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="nombre"
                      type="text"
                      name="nombre"
                      placeholder="Juan Jose"
                      value={form.nombre}
                      onChange={handleChange}
                      minLength={10}
                      maxLength={50}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#0F172A] focus:bg-white focus:ring-4 focus:ring-[#0F172A]/5"
                      required
                    />
                  </div>

                  {/* Apellidos */}
                  <div>
                    <label
                      htmlFor="apellido"
                      className="block mb-2 text-sm font-semibold text-[#0F172A]"
                    >
                      Apellidos <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="apellido"
                      type="text"
                      name="apellido"
                      placeholder="Pérez Sanchez"
                      value={form.apellido}
                      onChange={handleChange}
                      minLength={10}
                      maxLength={50}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#0F172A] focus:bg-white focus:ring-4 focus:ring-[#0F172A]/5"
                      required
                    />
                  </div>

                  {/* DNI */}
                  <div>
                    <label
                      htmlFor="dni"
                      className="block mb-2 text-sm font-semibold text-[#0F172A]"
                    >
                      DNI <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="dni"
                      type="text"
                      name="dni"
                      placeholder="12345678"
                      value={form.dni}
                      minLength={8}
                      maxLength={8}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#0F172A] focus:bg-white focus:ring-4 focus:ring-[#0F172A]/5"
                      required
                    />
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label
                      htmlFor="telefono"
                      className="block mb-2 text-sm font-semibold text-[#0F172A]"
                    >
                      Teléfono
                    </label>

                    <input
                      id="telefono"
                      type="text"
                      name="telefono"
                      placeholder="987654321"
                      value={form.telefono}
                      minLength={9}
                      maxLength={9}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#0F172A] focus:bg-white focus:ring-4 focus:ring-[#0F172A]/5"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block mb-2 text-sm font-semibold text-[#0F172A]"
                    >
                      Correo electrónico{' '}
                      <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="info@gmail.com"
                      value={form.email}
                      maxLength={30}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#0F172A] focus:bg-white focus:ring-4 focus:ring-[#0F172A]/5"
                      required
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="password"
                      className="block mb-2 text-sm font-semibold text-[#0F172A]"
                    >
                      Contraseña <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="password"
                      type="password"
                      name="password"
                      placeholder="Crea una contraseña segura"
                      value={form.password}
                      minLength={8}
                      maxLength={30}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] placeholder-slate-400 outline-none transition focus:border-[#0F172A] focus:bg-white focus:ring-4 focus:ring-[#0F172A]/5"
                      required
                    />
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="p-3.5 text-sm font-medium text-red-600 bg-red-50 rounded-xl border border-red-100 animate-fade-in">
                      {error}
                    </div>
                  )}
                </div>

                {/* Botón */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-3 px-4 rounded-xl bg-[#38BDF8] text-[#0F172A] text-sm font-bold hover:bg-[#299aca] active:scale-[0.99] transition-all focus:outline-none focus:ring-4 focus:ring-[#38BDF8]/30 disabled:opacity-50 disabled:pointer-events-none"
                  >
                    {loading ? 'Creando cuenta...' : 'Crear cuenta'}
                  </button>
                </div>
              </form>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-sm text-[#0F172A]/60">
                  ¿Ya tienes cuenta?{' '}
                  <Link
                    to="/login"
                    className="text-[#0F172A] font-bold hover:underline"
                  >
                    Inicia sesión
                  </Link>
                </p>
              </div>
            </div>
          </main>
        </div>

        <img src="/register-img.png" alt="login-img" />
      </div>
    </div>
  );
}

export default RegisterPage;
