import Image from "next/image";
import Link from "next/link";

// --- Componentes para las tarjetas (Bento Grid) ---
function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl bg-zinc-900 border border-zinc-800 p-6 overflow-hidden relative hover:border-zinc-700 transition-colors duration-300 ${className}`}>
      {children}
    </div>
  );
}

function Badge({ text }: { text: string }) {
  return (
    <span className="px-3 py-1 bg-zinc-800 rounded-full text-xs font-medium text-zinc-300 border border-zinc-700">
      {text}
    </span>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-zinc-100 p-4 md:p-8 flex justify-center">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">

        {/* 1. INTRODUCCIÓN (Ocupa 2 columnas y 2 filas) */}
        <Card className="md:col-span-2 md:row-span-2 flex flex-col justify-between gap-4">
          <div>
            <div className="w-16 h-16 rounded-full bg-indigo-500 mb-4 flex items-center justify-center text-2xl font-bold">
              {/* Aquí iría tu foto real con <Image /> */}
              E
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
              Hola, soy Enzo.
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Desarrollador de Software enfocado en crear soluciones modernas y eficientes.
              Pasé de los trabajos prácticos a crear productos digitales reales.
            </p>
          </div>
          <div className="flex gap-2 mt-4">
            <Link href="https://github.com/TU_USUARIO" target="_blank" className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-zinc-200 transition">
              GitHub
            </Link>
            <Link href="mailto:tu@email.com" className="bg-zinc-800 text-white px-6 py-2 rounded-full font-bold hover:bg-zinc-700 transition">
              Contactar
            </Link>
          </div>
        </Card>

        {/* 2. PROYECTO DESTACADO (El del trabajo práctico mejorado) */}
        <Card className="md:col-span-2 md:row-span-1 group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-900/50 to-indigo-900/50 z-0" />
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-2xl font-bold">Gestor de Tareas</h3>
              <div className="p-2 bg-black/30 rounded-full">↗</div>
            </div>
            <p className="text-zinc-300 text-sm mb-4">
              Aplicación de gestión optimizada. (Aquí describe tu TP).
            </p>
            <div className="flex gap-2">
              <Badge text="React" />
              <Badge text="Node.js" />
            </div>
          </div>
        </Card>

        {/* 3. STACK TECNOLÓGICO */}
        <Card className="md:col-span-1 md:row-span-2 bg-zinc-950">
          <h3 className="text-xl font-semibold mb-4 text-zinc-400">Stack</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-blue-500" /> Flutter / Dart
            </li>
            <li className="flex items-center gap-2 text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-yellow-500" /> JavaScript
            </li>
            <li className="flex items-center gap-2 text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-sky-500" /> React / Next.js
            </li>
            <li className="flex items-center gap-2 text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-green-500" /> Node.js
            </li>
            <li className="flex items-center gap-2 text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-orange-500" /> Git & GitHub
            </li>
          </ul>
        </Card>

        {/* 4. SOBRE MÍ / EDUCACIÓN */}
        <Card className="md:col-span-1 md:row-span-1 bg-gradient-to-br from-zinc-800 to-zinc-900">
          <h3 className="text-sm uppercase tracking-wider text-zinc-500 mb-2">Educación</h3>
          <p className="font-medium text-white">Estudiante de Programación</p>
          <p className="text-zinc-400 text-xs mt-1">Universidad Tecnológica...</p>
        </Card>

        {/* 5. PROYECTO SECUNDARIO (Tu portfolio anterior) */}
        <Card className="md:col-span-2 md:row-span-1">
          <h3 className="text-xl font-bold mb-2">Portfolio V1</h3>
          <p className="text-zinc-400 text-sm mb-4">
            Mi primer acercamiento al desarrollo web.
          </p>
          <div className="flex gap-2">
            <Badge text="HTML" />
            <Badge text="CSS" />
          </div>
        </Card>

        {/* 6. REDES / LOCALIZACIÓN */}
        <Card className="md:col-span-2 md:row-span-1 flex items-center justify-between">
          <div>
            <p className="text-zinc-500 text-xs uppercase">Ubicación</p>
            <p className="text-xl font-semibold">Argentina 🇦🇷</p>
          </div>
          <div className="flex gap-3">
            {/* Iconos sociales simplificados */}
            <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition cursor-pointer">In</div>
            <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition cursor-pointer">X</div>
          </div>
        </Card>

      </div>
    </main>
  );
}