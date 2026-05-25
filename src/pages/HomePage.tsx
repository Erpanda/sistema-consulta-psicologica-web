import Navbar from '../layouts/Navbar'
import Button from '../components/ui/Button';

// import Footer from '../layouts/Footer'

export default function HomePage() {
  return (
    <div className="font-sans antialiased bg-[#0F172A]">
      <Navbar isAuthenticated={false} />

      <section id="startSection" className="min-h-screen flex items-center px-8 md:px-24">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <span className="text-[#38BDF8] text-sm font-semibold tracking-widest uppercase">
              Tu bienestar emocional importa
            </span>
            <h1 className="text-5xl md:text-5xl font-bold text-white leading-tight">
              Acompañamiento Psicológico para Cada Etapa de tu Vida
            </h1>
            <p className="text-white/60 text-base leading-relaxed">
              Brindamos orientación y apoyo emocional en un espacio seguro, cercano y confidencial. Te ayudamos a afrontar desafíos personales, familiares y emocionales con atención profesional y humana.
            </p>
            <Button type="button" href={'#contactSection'}>
              Reserva tu cita
            </Button>
          </div>
          <div className="flex justify-center">
            <div className="w-full h-80 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
              <span className="text-white/20 text-sm">Imagen hero</span>
            </div>
          </div>
        </div>
      </section>

      <section id="usSection" className="bg-[#F1F5F9] py-24 px-8 md:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="flex justify-center">
            <div className="w-full h-72 rounded-2xl bg-[#0F172A]/5 border border-[#0F172A]/10 flex items-center justify-center">
              <span className="text-[#0F172A]/20 text-sm">Imagen nosotros</span>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <span className="text-[#38BDF8] text-sm font-semibold tracking-widest uppercase">Sobre nosotros</span>
            <h2 className="text-3xl font-bold text-[#0F172A] leading-tight">
              Un espacio donde puedes sentirte escuchado
            </h2>
            <p className="text-[#0F172A]/60 leading-relaxed">
              Creemos que la salud mental merece la misma atención que cualquier otra área de la vida. Nuestro objetivo es acompañarte en tu proceso personal mediante sesiones psicológicas enfocadas en el bienestar emocional, la comunicación y el crecimiento individual.
            </p>
            <p className="text-[#0F172A]/60 leading-relaxed">
              Trabajamos desde la empatía, la confianza y el respeto, creando un entorno tranquilo donde puedas expresarte libremente.
            </p>
          </div>
        </div>
      </section>

      <section id="servicesSection" className="bg-white py-24 px-8 md:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#38BDF8] text-sm font-semibold tracking-widest uppercase">Lo que ofrecemos</span>
            <h2 className="text-3xl font-bold text-[#0F172A] mt-2">Nuestros Servicios</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Terapia Individual', description: 'Acompañamiento emocional para ansiedad, estrés, autoestima, inseguridades y situaciones personales del día a día.' },
              { title: 'Terapia Familiar', description: 'Orientación para fortalecer la comunicación, resolver conflictos y mejorar la convivencia familiar.' },
              { title: 'Terapia de Pareja', description: 'Espacio para trabajar la confianza, la comunicación y la estabilidad emocional en la relación.' },
              { title: 'Orientación Emocional', description: 'Apoyo psicológico para momentos difíciles, cambios importantes o situaciones que generan carga emocional.' },
              { title: 'Atención para Adolescentes', description: 'Acompañamiento en temas emocionales, académicos, sociales y familiares durante esta etapa de crecimiento.' },
              { title: 'Sesiones Virtuales', description: 'Atención psicológica online desde cualquier lugar, con la misma privacidad y cercanía.' },
            ].map((service) => (
              <div key={service.title} className="bg-[#F1F5F9] rounded-2xl p-6 flex flex-col gap-3 border border-slate-200/60 hover:shadow-md transition">
                <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/10 flex items-center justify-center">
                  <span className="text-[#38BDF8] text-lg">✦</span>
                </div>
                <h3 className="font-bold text-[#0F172A]">{service.title}</h3>
                <p className="text-sm text-[#0F172A]/60 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0F172A] py-24 px-8 md:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#38BDF8] text-sm font-semibold tracking-widest uppercase">Nuestro compromiso</span>
            <h2 className="text-3xl font-bold text-white mt-2">¿Por qué elegirnos?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Atención cercana y humana', description: 'Cada persona vive procesos distintos, por eso ofrecemos una atención personalizada y empática.' },
              { title: 'Confidencialidad', description: 'Tu información y tus sesiones siempre serán tratadas con total privacidad.' },
              { title: 'Flexibilidad de horarios', description: 'Disponibilidad de citas presenciales y virtuales adaptadas a tu rutina.' },
              { title: 'Profesionales comprometidos', description: 'Psicólogos preparados para acompañarte de manera ética y responsable.' },
            ].map((reason) => (
              <div key={reason.title} className="bg-white/5 rounded-2xl p-6 flex flex-col gap-3 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/10 flex items-center justify-center">
                  <span className="text-[#38BDF8] text-lg">✦</span>
                </div>
                <h3 className="font-bold text-white">{reason.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F1F5F9] py-24 px-8 md:px-24">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-3xl md:text-4xl font-bold text-[#0F172A] leading-relaxed">
            "Hablar también es una forma de sanar."
          </p>
        </div>
      </section>

      <section id="contactSection" className="bg-white py-24 px-8 md:px-24">
        <div className="max-w-2xl mx-auto text-center flex flex-col gap-6">
          <span className="text-[#38BDF8] text-sm font-semibold tracking-widest uppercase">Da el primer paso</span>
          <h2 className="text-3xl font-bold text-[#0F172A]">Agenda tu primera cita</h2>
          <p className="text-[#0F172A]/60 leading-relaxed">
            Dar el primer paso puede parecer difícil, pero no tienes que hacerlo solo. Estamos aquí para escucharte y acompañarte en tu proceso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/register" className="px-6 py-3 rounded-xl bg-[#38BDF8] text-[#0F172A] text-sm font-bold hover:bg-[#299aca] transition-all">
              Agendar cita
            </a>
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl bg-[#0F172A] text-white text-sm font-bold hover:bg-[#1e293b] transition-all">
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* <Footer isAuthenticated={false} /> */}
    </div>
  )
}