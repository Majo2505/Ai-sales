'use client'
import Link from 'next/link'

import { useState, useEffect, useRef } from 'react'

// ═══════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════

interface Mensaje {
  id: number
  rol: 'usuario' | 'ia'
  contenido: string
  hora: string
}

interface Analytics {
  leadScore: number
  emociones: string[]
  intencion: string
  objeciones: string[]
  interesFinanciamiento: string
  ahorroMensual: number
  ahorroAnual: number
  reduccionCO2: number
  probabilidadConversion: number
  personalidad: string[]
  siguienteAccion: string
  riesgoAbandono: string
}

interface Paso {
  usuario: string
  ia: string
  analytics: Analytics
}

// ═══════════════════════════════════════════════════════════════════
// DATOS DE CONVERSACIÓN
// ═══════════════════════════════════════════════════════════════════

const PASOS: Paso[] = [
  {
    usuario: 'Hola, vi un anuncio de Quantum en Instagram. ¿Cuánto cuesta un auto eléctrico?',
    ia: `¡Hola! Bienvenido/a a Quantum Motors ⚡

Me alegra que hayas llegado desde Instagram. Los vehículos eléctricos varían según el modelo, pero el número que más importa es el ahorro real que generan desde el día uno:

- Sin gastos en gasolina — hasta $400/mes menos
- Mantenimiento 60% más económico que un auto convencional
- Incentivos fiscales disponibles en tu ciudad

Tenemos opciones desde compactos eficientes hasta SUVs premium. ¿Cuál es tu uso principal del vehículo? ¿Trabajo diario, viajes familiares, o ambos?`,
    analytics: {
      leadScore: 42,
      emociones: ['Curioso', 'Exploratorio'],
      intencion: 'Medio',
      objeciones: [],
      interesFinanciamiento: 'Bajo',
      ahorroMensual: 380,
      ahorroAnual: 4560,
      reduccionCO2: 2.1,
      probabilidadConversion: 38,
      personalidad: ['Orientado al precio', 'Investigando'],
      siguienteAccion: 'Descubrir necesidades del cliente',
      riesgoAbandono: 'Medio',
    },
  },
  {
    usuario: 'Uso mi auto todos los días para ir al trabajo.',
    ia: `Ese es exactamente el perfil donde un EV brilla más 🌟

Con uso diario para el trabajo, los números son contundentes. Dependiendo de tu ciudad y distancia, podrías ahorrar entre $300 y $450 al mes en combustible — desde el primer mes.

Para darte la recomendación exacta necesito conocerte un poco mejor:

→ ¿Cuántos kilómetros recorres al día?
→ ¿En qué ciudad o región vives?
→ ¿Viajas solo o con familia?
→ ¿Cuál sería tu presupuesto aproximado?

Con estos datos calculo tu ahorro real mes a mes y te muestro el modelo ideal para tu estilo de vida.`,
    analytics: {
      leadScore: 61,
      emociones: ['Curioso', 'Interesado', 'Evaluando'],
      intencion: 'Alto',
      objeciones: [],
      interesFinanciamiento: 'Moderado',
      ahorroMensual: 380,
      ahorroAnual: 4560,
      reduccionCO2: 2.1,
      probabilidadConversion: 54,
      personalidad: ['Orientado al valor', 'Práctico', 'Familiar'],
      siguienteAccion: 'Calificar perfil y distancia diaria',
      riesgoAbandono: 'Bajo',
    },
  },
  {
    usuario: 'Me preocupa el financiamiento.',
    ia: `Totalmente comprensible, es una decisión importante 💡

La gran noticia: Quantum Motors tiene opciones de financiamiento diseñadas para que el cambio sea cómodo:

✓ Pagos desde $189/mes con enganche mínimo
✓ Plazos de 24, 36, 48 o 60 meses
✓ Aprobación en 24 horas con documentación básica
✓ Tasa preferencial para compradores de su primer EV

Lo más interesante: el ahorro en combustible cubre hasta el 60% de la mensualidad. En muchos casos el auto prácticamente se paga solo con lo que dejas de gastar en gasolina.

¿Te preparo una simulación de financiamiento personalizada?`,
    analytics: {
      leadScore: 73,
      emociones: ['Cauteloso', 'Financieramente interesado', 'Considerando'],
      intencion: 'Alto',
      objeciones: ['Financiamiento', 'Costo inicial'],
      interesFinanciamiento: 'Fuerte',
      ahorroMensual: 380,
      ahorroAnual: 4560,
      reduccionCO2: 2.1,
      probabilidadConversion: 66,
      personalidad: ['Analítico', 'Orientado al valor', 'Familiar'],
      siguienteAccion: 'Ofrecer simulación de financiamiento',
      riesgoAbandono: 'Bajo',
    },
  },
  {
    usuario: 'Creo que sí me interesa.',
    ia: `¡Excelente decisión! Basado en tu perfil, el modelo perfecto para ti es el Quantum Aura 400 ⚡

🚗 Autonomía: 420 km por carga completa
⚡ Carga al 80% en solo 25 minutos
👨‍👩‍👧 5 pasajeros — ideal para familia
🛡️ Sistema de seguridad autónoma nivel 3
💰 Desde $28,900 — financiamiento desde $249/mes

Tu ahorro anual estimado: $4,560

Para que lo conozcas en persona puedo agendarte:
→ Una prueba de manejo sin ningún compromiso
→ Visita al showroom con asesor personalizado
→ Consulta de financiamiento con condiciones especiales

¿Qué te gustaría hacer primero?`,
    analytics: {
      leadScore: 82,
      emociones: ['Positivo', 'Emocionado', 'Listo para decidir'],
      intencion: 'Muy Alto',
      objeciones: ['Autonomía de batería'],
      interesFinanciamiento: 'Fuerte',
      ahorroMensual: 380,
      ahorroAnual: 4560,
      reduccionCO2: 2.8,
      probabilidadConversion: 78,
      personalidad: ['Analítico', 'Familiar', 'Orientado al valor'],
      siguienteAccion: 'Agendar prueba de manejo',
      riesgoAbandono: 'Muy Bajo',
    },
  },
  {
    usuario: 'Quiero agendar un test drive.',
    ia: `¡Perfecto! Sentir el Quantum Aura 400 en persona es la mejor forma de tomar tu decisión 🚗⚡`,
    analytics: {
      leadScore: 95,
      emociones: ['Decidido', 'Entusiasmado', 'Comprometido'],
      intencion: 'Muy Alto',
      objeciones: [],
      interesFinanciamiento: 'Fuerte',
      ahorroMensual: 380,
      ahorroAnual: 4560,
      reduccionCO2: 2.8,
      probabilidadConversion: 92,
      personalidad: ['Analítico', 'Familiar', 'Orientado al valor'],
      siguienteAccion: 'Confirmar cita de test drive',
      riesgoAbandono: 'Muy Bajo',
    },
  },
]

const HORARIOS = [
  { id: 'vie-16', dia: 'Viernes', fecha: '23 Mayo', hora: '16:00', lugares: 3 },
  { id: 'sab-10', dia: 'Sábado',  fecha: '24 Mayo', hora: '10:00', lugares: 2 },
  { id: 'sab-15', dia: 'Sábado',  fecha: '24 Mayo', hora: '15:00', lugares: 5 },
]

// ═══════════════════════════════════════════════════════════════════
// SUBCOMPONENTES
// ═══════════════════════════════════════════════════════════════════

function ProgresoCircular({ valor, oscuro }: { valor: number; oscuro: boolean }) {
  const r      = 32
  const circ   = 2 * Math.PI * r
  const offset = circ - (valor / 100) * circ
  const color  = valor >= 80 ? '#00FFB2' : valor >= 60 ? '#00D1FF' : '#F59E0B'

  return (
    <div className="relative w-20 h-20 flex items-center justify-center flex-shrink-0">
      <svg width="80" height="80" className="absolute -rotate-90">
        <circle
          cx="40" cy="40" r={r}
          fill="none"
          stroke={oscuro ? 'rgba(255,255,255,0.08)' : '#E2E8F0'}
          strokeWidth="5"
        />
        <circle
          cx="40" cy="40" r={r}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1), stroke 0.5s ease' }}
        />
      </svg>
      <div className="z-10 text-center leading-tight">
        <div className={`text-xl font-bold font-mono ${oscuro ? 'text-white' : 'text-slate-900'}`}>
          {valor}
        </div>
        <div className="text-[9px] text-slate-500 uppercase tracking-wider">/100</div>
      </div>
    </div>
  )
}

function IndicadorEscribiendo({ oscuro }: { oscuro: boolean }) {
  return (
    <div className="flex items-end gap-2 animate-slideIn">
      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs
        ${oscuro ? 'bg-cyan-500/20 border border-cyan-500/30' : 'bg-cyan-50 border border-cyan-200'}`}>
        ⚡
      </div>
      <div className={`px-4 py-3 rounded-2xl rounded-tl-sm
        ${oscuro ? 'bg-white/[0.05] border border-white/[0.08]' : 'bg-white border border-slate-200 shadow-sm'}`}>
        <div className="flex gap-1.5 items-center h-4">
          <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block animate-dot1" />
          <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block animate-dot2" />
          <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block animate-dot3" />
        </div>
      </div>
      <span className={`text-[11px] mb-1 ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>
        Quantum AI procesando…
      </span>
    </div>
  )
}

function BurbujaMensaje({ msg, oscuro }: { msg: Mensaje; oscuro: boolean }) {
  const esIA = msg.rol === 'ia'
  return (
    <div className={`flex items-end gap-2 animate-slideIn ${!esIA ? 'flex-row-reverse' : ''}`}>
      {esIA && (
        <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs
          ${oscuro
            ? 'bg-gradient-to-br from-cyan-500/30 to-blue-600/20 border border-cyan-500/30'
            : 'bg-cyan-50 border border-cyan-200'}`}>
          ⚡
        </div>
      )}
      <div className={`flex flex-col max-w-[80%] ${!esIA ? 'items-end' : 'items-start'}`}>
        <div className={`px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
          esIA
            ? `rounded-2xl rounded-tl-sm ${oscuro
                ? 'bg-white/[0.05] border border-white/[0.08] text-slate-200'
                : 'bg-white border border-slate-200 text-slate-800 shadow-sm'}`
            : 'rounded-2xl rounded-br-sm bg-gradient-to-br from-[#00C4F0] to-[#0074C2] text-white'
        }`}>
          {msg.contenido}
        </div>
        <span className={`text-[10px] mt-1 px-1 ${oscuro ? 'text-slate-600' : 'text-slate-400'}`}>
          {msg.hora}
        </span>
      </div>
    </div>
  )
}

function BarraIntencion({ intencion, oscuro }: { intencion: string; oscuro: boolean }) {
  const niveles: Record<string, number> = { 'Bajo': 18, 'Medio': 46, 'Alto': 74, 'Muy Alto': 94 }
  const pct   = niveles[intencion] ?? 50
  const color = pct >= 74 ? '#00FFB2' : pct >= 46 ? '#00D1FF' : '#F59E0B'
  return (
    <div className={`h-2 rounded-full overflow-hidden ${oscuro ? 'bg-white/10' : 'bg-slate-100'}`}>
      <div
        className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  )
}

function PanelAnalytics({
  datos, oscuro, onCerrar,
}: {
  datos: Analytics; oscuro: boolean; onCerrar: () => void
}) {
  const colorIntencion: Record<string, string> = {
    'Bajo': 'text-amber-400', 'Medio': 'text-blue-400',
    'Alto': 'text-cyan-400',  'Muy Alto': 'text-green-400',
  }
  const estiloRiesgo: Record<string, string> = {
    'Alto':     'text-red-400   bg-red-400/10   border-red-400/20',
    'Medio':    'text-amber-400 bg-amber-400/10 border-amber-400/20',
    'Bajo':     'text-cyan-400  bg-cyan-400/10  border-cyan-400/20',
    'Muy Bajo': 'text-green-400 bg-green-400/10 border-green-400/20',
  }
  const tarjeta = `p-3 rounded-xl border ${
    oscuro ? 'bg-white/[0.04] border-white/[0.08]' : 'bg-white border-slate-200 shadow-sm'
  }`
  const lbl = `text-xs font-semibold ${oscuro ? 'text-slate-400' : 'text-slate-500'}`

  return (
    <div className="h-full overflow-y-auto scrollbar-thin p-4 space-y-3">
      {/* Cabecera */}
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-xs uppercase tracking-widest font-bold ${oscuro ? 'text-cyan-400' : 'text-cyan-600'}`}>
            Análisis en Tiempo Real
          </p>
          <p className={`text-[10px] flex items-center gap-1.5 mt-0.5 ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>
            Motor IA Activo
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse inline-block" />
          </p>
        </div>
        <button onClick={onCerrar}
          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs transition-colors
            ${oscuro ? 'hover:bg-white/10 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}>
          ✕
        </button>
      </div>

      {/* Lead Score */}
      <div className={tarjeta}>
        <p className={`${lbl} mb-2`}>Lead Score</p>
        <div className="flex items-center gap-3">
          <ProgresoCircular valor={datos.leadScore} oscuro={oscuro} />
          <div className="flex-1 min-w-0">
            <p className={`text-[11px] ${oscuro ? 'text-slate-400' : 'text-slate-500'}`}>Prob. de Conversión</p>
            <p className={`text-2xl font-bold font-mono leading-none mt-0.5
              ${datos.probabilidadConversion >= 80 ? 'text-green-400' : 'text-cyan-400'}`}>
              {datos.probabilidadConversion}%
            </p>
            <p className={`text-[10px] mt-0.5 ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>de conversión estimada</p>
          </div>
        </div>
      </div>

      {/* Emociones */}
      <div className={tarjeta}>
        <p className={`${lbl} mb-2`}>Estado Emocional</p>
        <div className="flex flex-wrap gap-1.5">
          {datos.emociones.map((e) => (
            <span key={e} className={`px-2 py-0.5 rounded-full text-[10px] font-medium border
              ${oscuro ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20' : 'bg-cyan-50 text-cyan-700 border-cyan-200'}`}>
              {e}
            </span>
          ))}
        </div>
      </div>

      {/* Intención */}
      <div className={tarjeta}>
        <div className="flex items-center justify-between mb-2">
          <p className={lbl}>Intención de Compra</p>
          <span className={`text-xs font-bold ${colorIntencion[datos.intencion] ?? 'text-cyan-400'}`}>
            {datos.intencion}
          </span>
        </div>
        <BarraIntencion intencion={datos.intencion} oscuro={oscuro} />
      </div>

      {/* Objeciones */}
      {datos.objeciones.length > 0 && (
        <div className={`p-3 rounded-xl border
          ${oscuro ? 'bg-amber-500/10 border-amber-500/20' : 'bg-amber-50 border-amber-200'}`}>
          <p className={`text-xs font-bold mb-1.5 ${oscuro ? 'text-amber-400' : 'text-amber-600'}`}>
            ⚠ Objeciones Detectadas
          </p>
          {datos.objeciones.map((o) => (
            <p key={o} className={`text-xs ${oscuro ? 'text-amber-300/80' : 'text-amber-700'}`}>• {o}</p>
          ))}
        </div>
      )}

      {/* Ahorro EV */}
      <div className={`p-3 rounded-xl border
        ${oscuro ? 'bg-green-500/10 border-green-500/20' : 'bg-green-50 border-green-200'}`}>
        <p className={`text-xs font-bold mb-2 ${oscuro ? 'text-green-400' : 'text-green-600'}`}>
          💰 Ahorro EV Estimado
        </p>
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            { label: 'Mensual',  valor: `$${datos.ahorroMensual}` },
            { label: 'Anual',    valor: `$${datos.ahorroAnual.toLocaleString()}` },
            { label: 'CO₂/año', valor: `${datos.reduccionCO2}t` },
          ].map((item) => (
            <div key={item.label}>
              <p className={`text-[10px] ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>{item.label}</p>
              <p className={`text-sm font-bold ${oscuro ? 'text-green-400' : 'text-green-600'}`}>{item.valor}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Financiamiento */}
      <div className={tarjeta}>
        <div className="flex items-center justify-between">
          <p className={lbl}>Interés Financiamiento</p>
          <span className={`text-xs font-semibold
            ${datos.interesFinanciamiento === 'Fuerte' ? 'text-green-400'
              : datos.interesFinanciamiento === 'Moderado' ? 'text-cyan-400' : 'text-slate-400'}`}>
            {datos.interesFinanciamiento}
          </span>
        </div>
      </div>

      {/* Personalidad */}
      <div className={tarjeta}>
        <p className={`${lbl} mb-2`}>Perfil de Personalidad</p>
        <div className="flex flex-wrap gap-1.5">
          {datos.personalidad.map((p) => (
            <span key={p} className={`px-2 py-0.5 rounded-full text-[10px] border
              ${oscuro ? 'bg-blue-500/10 text-blue-300 border-blue-500/20' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* Próxima acción */}
      <div className={`p-3 rounded-xl border
        ${oscuro ? 'bg-cyan-500/10 border-cyan-500/20' : 'bg-cyan-50 border-cyan-200'}`}>
        <p className={`text-[10px] uppercase tracking-widest font-bold mb-1
          ${oscuro ? 'text-cyan-400' : 'text-cyan-600'}`}>
          Próxima Mejor Acción
        </p>
        <p className={`text-xs font-medium ${oscuro ? 'text-slate-200' : 'text-slate-800'}`}>
          {datos.siguienteAccion}
        </p>
      </div>

      {/* Riesgo de abandono */}
      <div className={tarjeta}>
        <div className="flex items-center justify-between">
          <p className={lbl}>Riesgo de Abandono</p>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border
            ${estiloRiesgo[datos.riesgoAbandono] ?? 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20'}`}>
            {datos.riesgoAbandono}
          </span>
        </div>
      </div>
    </div>
  )
}

function SeccionHorarios({
  oscuro, seleccionado, onSeleccionar, onConfirmar,
}: {
  oscuro: boolean
  seleccionado: string | null
  onSeleccionar: (id: string) => void
  onConfirmar: () => void
}) {
  return (
    <div className={`p-3 rounded-xl border animate-slideIn
      ${oscuro ? 'bg-cyan-500/[0.06] border-cyan-500/20' : 'bg-cyan-50 border-cyan-200'}`}>
      <p className={`text-xs font-bold mb-3 ${oscuro ? 'text-cyan-400' : 'text-cyan-700'}`}>
        📅 Horarios Disponibles — Quantum Motors
      </p>
      <div className="space-y-2">
        {HORARIOS.map((h) => (
          <button key={h.id} onClick={() => onSeleccionar(h.id)}
            className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all duration-200 active:scale-[0.98]
              ${seleccionado === h.id
                ? oscuro ? 'bg-cyan-500/20 border-cyan-400/50' : 'bg-cyan-100 border-cyan-400'
                : oscuro ? 'bg-white/[0.04] border-white/[0.08] hover:bg-white/[0.08]'
                  : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'}`}>
            <div>
              <p className={`text-sm font-semibold ${oscuro ? 'text-white' : 'text-slate-800'}`}>
                {h.dia} {h.fecha}
              </p>
              <p className={`text-[10px] mt-0.5 ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>
                {h.lugares} lugares disponibles
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-base font-bold font-mono
                ${seleccionado === h.id ? 'text-cyan-400' : oscuro ? 'text-slate-300' : 'text-slate-700'}`}>
                {h.hora}
              </span>
              {seleccionado === h.id && (
                <span className="w-5 h-5 rounded-full bg-cyan-400 flex items-center justify-center text-[10px] text-black font-bold animate-fadeIn">
                  ✓
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
      {seleccionado && (
        <button onClick={onConfirmar}
          className="mt-3 w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-bold hover:opacity-90 active:scale-[0.97] transition-all duration-150 shadow-lg shadow-cyan-500/20 animate-fadeIn">
          Confirmar Test Drive ⚡
        </button>
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════
// COMPONENTE PRINCIPAL
// ═══════════════════════════════════════════════════════════════════

export default function QuantumSalesEngine() {
  const [oscuro, setOscuro]                     = useState(true)
  const [mensajes, setMensajes]                 = useState<Mensaje[]>([])
  const [paso, setPaso]                         = useState(-1)
  const [escribiendo, setEscribiendo]           = useState(false)
  const [analytics, setAnalytics]               = useState<Analytics>(PASOS[0].analytics)
  const [mostrarHorarios, setMostrarHorarios]   = useState(false)
  const [mostrarAnalytics, setMostrarAnalytics] = useState(false)
  const [horarioSel, setHorarioSel]             = useState<string | null>(null)
  const [confirmado, setConfirmado]             = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', oscuro)
  }, [oscuro])

  useEffect(() => {
    const t = setTimeout(() => setPaso(0), 1500)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (paso < 0 || paso >= PASOS.length) return
    let cancelado = false
    const timers: ReturnType<typeof setTimeout>[] = []

    const agregarMensaje = (rol: 'usuario' | 'ia', contenido: string) => {
      if (cancelado) return
      const ahora = new Date()
      const hora  = `${ahora.getHours()}:${String(ahora.getMinutes()).padStart(2, '0')}`
      setMensajes((prev) => [...prev, { id: Date.now() + Math.random(), rol, contenido, hora }])
    }

    timers.push(setTimeout(() => {
      if (cancelado) return
      agregarMensaje('usuario', PASOS[paso].usuario)

      timers.push(setTimeout(() => {
        if (cancelado) return
        setEscribiendo(true)

        timers.push(setTimeout(() => {
          if (cancelado) return
          setEscribiendo(false)
          agregarMensaje('ia', PASOS[paso].ia)
          setAnalytics(PASOS[paso].analytics)

          if (paso === PASOS.length - 1) {
           timers.push(setTimeout(() => {
              if (!cancelado) window.open('http://localhost:3001', '_blank')
              }, 700))
          } else {
            timers.push(setTimeout(() => { if (!cancelado) setPaso((p) => p + 1) }, 4500))
          }
        }, 2600))
      }, 650))
    }, paso === 0 ? 400 : 0))

    return () => { cancelado = true; timers.forEach(clearTimeout) }
  }, [paso])

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [mensajes, escribiendo, mostrarHorarios])

  const handleConfirmar = () => {
    const horario = HORARIOS.find((h) => h.id === horarioSel)
    if (!horario) return
    setMostrarHorarios(false)
    setConfirmado(true)

    // Redirige al sistema de agendamiento en localhost:3001
    window.open('http://localhost:3001', '_blank')
  }
  return (
    <div className={`min-h-screen flex items-center justify-center p-3 sm:p-6 transition-colors duration-300
      ${oscuro ? 'bg-[#030610]' : 'bg-slate-100'}`}>
      <div className="flex items-start gap-4 w-full max-w-5xl justify-center">

        {/* Marco del teléfono */}
        <div
          className={`relative flex flex-col w-full max-w-[390px] flex-shrink-0 rounded-[36px] overflow-hidden shadow-2xl transition-colors duration-300
            ${oscuro ? 'bg-[#060816] border border-white/[0.08] shadow-black/70' : 'bg-white border border-slate-200 shadow-slate-300/50'}`}
          style={{ height: '844px' }}>

          {/* HEADER */}
          <header className={`flex-shrink-0 px-4 pt-5 pb-3 border-b
            ${oscuro ? 'border-white/[0.06] bg-[#060816]' : 'border-slate-100 bg-white'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-700 flex items-center justify-center text-white font-bold text-base shadow-lg shadow-cyan-500/30 animate-glowRing">
                  Q
                </div>
                <div>
                  <p className={`text-sm font-bold leading-none tracking-tight font-display ${oscuro ? 'text-white' : 'text-slate-900'}`}>
                    Quantum AI
                  </p>
                  <p className={`text-[9px] uppercase tracking-[0.15em] font-semibold ${oscuro ? 'text-cyan-400' : 'text-cyan-600'}`}>
                    Sales Engine
                  </p>
                </div>
              </div>
              {/* Cambia esta sección en tu Header */}
<div className="flex items-center gap-2">
  {/* NUEVO: Botón para ir al Dashboard */}
  <Link href="/dashboard"
    className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all
      ${oscuro ? 'border-purple-500/30 text-purple-400 bg-purple-500/10 hover:bg-purple-500/20'
        : 'border-purple-300 text-purple-600 bg-purple-50 hover:bg-purple-100'}`}>
    Ver Dashboard 📊
  </Link>

  <button onClick={() => setMostrarAnalytics(!mostrarAnalytics)}
    className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all
      ${oscuro ? 'border-cyan-500/30 text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20'
        : 'border-cyan-300 text-cyan-600 bg-cyan-50 hover:bg-cyan-100'}`}>
    Analytics
  </button>
  
  <button onClick={() => setOscuro(!oscuro)}
    className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm transition-all
      ${oscuro ? 'bg-white/10 hover:bg-white/20' : 'bg-slate-100 hover:bg-slate-200'}`}>
    {oscuro ? '☀️' : '🌙'}
  </button>
</div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border
                ${oscuro ? 'bg-pink-500/10 text-pink-300 border-pink-500/20' : 'bg-pink-50 text-pink-600 border-pink-200'}`}>
                📸 Instagram Lead
              </span>
              <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border
                ${oscuro ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20' : 'bg-cyan-50 text-cyan-600 border-cyan-200'}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Sesión IA Activa
              </span>
              {confirmado && (
                <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border animate-fadeIn
                  ${oscuro ? 'bg-green-500/10 text-green-300 border-green-500/20' : 'bg-green-50 text-green-600 border-green-200'}`}>
                  ✅ Convertido
                </span>
              )}
            </div>
          </header>

          {/* MENSAJES */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin px-4 py-4 space-y-4">
            {mensajes.length === 0 && !escribiendo && (
              <div className="h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-2xl animate-aiPulse
                    ${oscuro ? 'bg-cyan-500/20 border border-cyan-500/30' : 'bg-cyan-50 border border-cyan-200'}`}>
                    ⚡
                  </div>
                  <div>
                    <p className={`text-sm font-semibold font-display ${oscuro ? 'text-slate-300' : 'text-slate-600'}`}>
                      Iniciando motor de ventas IA
                    </p>
                    <p className={`text-xs mt-1 ${oscuro ? 'text-slate-600' : 'text-slate-400'}`}>
                      Analizando lead de Instagram…
                    </p>
                  </div>
                  <div className="flex justify-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block animate-dot1" />
                    <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block animate-dot2" />
                    <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block animate-dot3" />
                  </div>
                </div>
              </div>
            )}
            {mensajes.map((msg) => <BurbujaMensaje key={msg.id} msg={msg} oscuro={oscuro} />)}
            {escribiendo && <IndicadorEscribiendo oscuro={oscuro} />}
            {mostrarHorarios && !confirmado && (
              <SeccionHorarios
                oscuro={oscuro}
                seleccionado={horarioSel}
                onSeleccionar={setHorarioSel}
                onConfirmar={handleConfirmar}
              />
            )}
          </div>

          {/* BARRA DE ACCIONES */}
          <div className={`flex-shrink-0 px-3 pb-6 pt-3 border-t
            ${oscuro ? 'border-white/[0.06] bg-[#060816]' : 'border-slate-100 bg-white'}`}>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Agendar Test Drive', icon: '🚗', primary: true },
                { label: 'Financiamiento',     icon: '💰', primary: false },
                { label: 'Comparar EVs',        icon: '⚡', primary: false },
                { label: 'Ir al Showroom',      icon: '📍', primary: false },
              ].map((btn) => (
                <button key={btn.label}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 active:scale-[0.96]
                    ${btn.primary
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40'
                      : oscuro
                        ? 'bg-white/[0.06] border border-white/[0.10] text-slate-300 hover:bg-white/10'
                        : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'}`}>
                  <span>{btn.icon}</span>
                  <span>{btn.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Panel Analytics lateral (solo escritorio) */}
        {mostrarAnalytics && (
          <div
            className={`hidden lg:flex flex-col w-72 rounded-2xl overflow-hidden flex-shrink-0 border animate-slideIn
              ${oscuro ? 'bg-[#060816] border-white/[0.08]' : 'bg-white border-slate-200 shadow-xl'}`}
            style={{ height: '844px' }}>
            <PanelAnalytics datos={analytics} oscuro={oscuro} onCerrar={() => setMostrarAnalytics(false)} />
          </div>
        )}
      </div>

      {/* Panel Analytics móvil (bottom sheet) */}
      {mostrarAnalytics && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end animate-fadeIn">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMostrarAnalytics(false)} />
          <div className={`relative rounded-t-2xl overflow-hidden max-h-[78vh] border-t
            ${oscuro ? 'bg-[#060816] border-white/10' : 'bg-white border-slate-200'}`}>
            <div className={`w-10 h-1 rounded-full mx-auto mt-3 mb-1 ${oscuro ? 'bg-white/20' : 'bg-slate-300'}`} />
            <PanelAnalytics datos={analytics} oscuro={oscuro} onCerrar={() => setMostrarAnalytics(false)} />
          </div>
        </div>
      )}
    </div>
  )
}