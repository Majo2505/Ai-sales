'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

// ═══════════════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════════════

interface Lead {
  id: string
  nombre: string
  fuente: string
  fuenteColor: string
  leadScore: number
  emocion: string
  intencion: 'Bajo' | 'Medio' | 'Alto' | 'Muy Alto'
  modelo: string
  estado: 'activo' | 'en_espera' | 'convertido'
  tiempo: string
  probabilidad: number
  objeciones: string[]
  ahorroMensual: number
}

// ═══════════════════════════════════════════════════════════════════
// DATOS MOCK
// ═══════════════════════════════════════════════════════════════════

const LEADS: Lead[] = [
  {
    id: '1',
    nombre: 'Carlos M.',
    fuente: 'Instagram',
    fuenteColor: 'bg-pink-500/15 text-pink-300 border-pink-500/20',
    leadScore: 95,
    emocion: 'Decidido',
    intencion: 'Muy Alto',
    modelo: 'Quantum Aura 400',
    estado: 'activo',
    tiempo: '2 min',
    probabilidad: 92,
    objeciones: [],
    ahorroMensual: 380,
  },
  {
    id: '2',
    nombre: 'Ana R.',
    fuente: 'TikTok',
    fuenteColor: 'bg-purple-500/15 text-purple-300 border-purple-500/20',
    leadScore: 73,
    emocion: 'Interesada',
    intencion: 'Alto',
    modelo: 'Quantum Volt 300',
    estado: 'activo',
    tiempo: '8 min',
    probabilidad: 66,
    objeciones: ['Financiamiento'],
    ahorroMensual: 310,
  },
  {
    id: '3',
    nombre: 'Miguel S.',
    fuente: 'Facebook',
    fuenteColor: 'bg-blue-500/15 text-blue-300 border-blue-500/20',
    leadScore: 61,
    emocion: 'Evaluando',
    intencion: 'Medio',
    modelo: 'Quantum City 200',
    estado: 'activo',
    tiempo: '15 min',
    probabilidad: 54,
    objeciones: ['Precio', 'Autonomía'],
    ahorroMensual: 260,
  },
  {
    id: '4',
    nombre: 'Lucía P.',
    fuente: 'Instagram',
    fuenteColor: 'bg-pink-500/15 text-pink-300 border-pink-500/20',
    leadScore: 82,
    emocion: 'Positiva',
    intencion: 'Muy Alto',
    modelo: 'Quantum Aura 400',
    estado: 'convertido',
    tiempo: '1 hr',
    probabilidad: 78,
    objeciones: [],
    ahorroMensual: 380,
  },
  {
    id: '5',
    nombre: 'Roberto K.',
    fuente: 'Google Ads',
    fuenteColor: 'bg-amber-500/15 text-amber-300 border-amber-500/20',
    leadScore: 45,
    emocion: 'Cauteloso',
    intencion: 'Bajo',
    modelo: 'Quantum City 200',
    estado: 'en_espera',
    tiempo: '25 min',
    probabilidad: 32,
    objeciones: ['Costo inicial', 'Carga'],
    ahorroMensual: 220,
  },
  {
    id: '6',
    nombre: 'Sofía T.',
    fuente: 'Instagram',
    fuenteColor: 'bg-pink-500/15 text-pink-300 border-pink-500/20',
    leadScore: 88,
    emocion: 'Entusiasmada',
    intencion: 'Muy Alto',
    modelo: 'Quantum SUV 500',
    estado: 'activo',
    tiempo: '5 min',
    probabilidad: 84,
    objeciones: [],
    ahorroMensual: 430,
  },
  {
    id: '7',
    nombre: 'Diego F.',
    fuente: 'TikTok',
    fuenteColor: 'bg-purple-500/15 text-purple-300 border-purple-500/20',
    leadScore: 67,
    emocion: 'Curioso',
    intencion: 'Alto',
    modelo: 'Quantum Volt 300',
    estado: 'activo',
    tiempo: '11 min',
    probabilidad: 61,
    objeciones: ['Financiamiento'],
    ahorroMensual: 290,
  },
]

const STATS = [
  { label: 'Sesiones Activas', valor: 12, icono: '⚡', sufijo: '', cambio: '+3 hoy', colorBg: 'from-cyan-500/20 to-cyan-500/5', colorTexto: 'text-cyan-400', colorBorde: 'border-cyan-500/20' },
  { label: 'Leads Totales Hoy', valor: 47, icono: '👥', sufijo: '', cambio: '+12 vs ayer', colorBg: 'from-blue-500/20 to-blue-500/5', colorTexto: 'text-blue-400', colorBorde: 'border-blue-500/20' },
  { label: 'Tasa de Conversión', valor: 34, icono: '📈', sufijo: '%', cambio: '+8% vs ayer', colorBg: 'from-green-500/20 to-green-500/5', colorTexto: 'text-green-400', colorBorde: 'border-green-500/20' },
  { label: 'Test Drives Agendados', valor: 8, icono: '🚗', sufijo: '', cambio: '+2 hoy', colorBg: 'from-violet-500/20 to-violet-500/5', colorTexto: 'text-violet-400', colorBorde: 'border-violet-500/20' },
]

const FUENTES = [
  { nombre: 'Instagram', porcentaje: 58, color: '#EC4899' },
  { nombre: 'TikTok',    porcentaje: 21, color: '#A855F7' },
  { nombre: 'Facebook',  porcentaje: 13, color: '#3B82F6' },
  { nombre: 'Google',    porcentaje: 8,  color: '#F59E0B' },
]

const MODELOS = [
  { nombre: 'Quantum Aura 400', ventas: 14, color: '#00D1FF' },
  { nombre: 'Quantum Volt 300', ventas: 9,  color: '#00FFB2' },
  { nombre: 'Quantum SUV 500',  ventas: 7,  color: '#A855F7' },
  { nombre: 'Quantum City 200', ventas: 5,  color: '#F59E0B' },
]

// ═══════════════════════════════════════════════════════════════════
// SUBCOMPONENTES
// ═══════════════════════════════════════════════════════════════════

function CircularProgress({ valor, size = 56 }: { valor: number; size?: number }) {
  const r      = (size - 8) / 2
  const circ   = 2 * Math.PI * r
  const offset = circ - (valor / 100) * circ
  const color  = valor >= 80 ? '#00FFB2' : valor >= 60 ? '#00D1FF' : '#F59E0B'

  return (
    <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="4"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease, stroke 0.5s ease' }} />
      </svg>
      <span className="z-10 text-xs font-bold font-mono text-white">{valor}</span>
    </div>
  )
}

function BadgeEstado({ estado }: { estado: Lead['estado'] }) {
  const estilos = {
    activo:     'bg-green-500/15 text-green-300 border-green-500/25',
    en_espera:  'bg-amber-500/15 text-amber-300 border-amber-500/25',
    convertido: 'bg-cyan-500/15  text-cyan-300  border-cyan-500/25',
  }
  const labels = { activo: '● Activo', en_espera: '◌ En espera', convertido: '✓ Convertido' }

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${estilos[estado]}`}>
      {labels[estado]}
    </span>
  )
}

function BadgeIntencion({ intencion }: { intencion: Lead['intencion'] }) {
  const estilos: Record<string, string> = {
    'Bajo':     'text-amber-400',
    'Medio':    'text-blue-400',
    'Alto':     'text-cyan-400',
    'Muy Alto': 'text-green-400',
  }
  return <span className={`text-xs font-bold ${estilos[intencion]}`}>{intencion}</span>
}

function PanelDetalle({ lead, oscuro, onCerrar }: { lead: Lead; oscuro: boolean; onCerrar: () => void }) {
  const tarjeta = `p-3 rounded-xl border ${oscuro ? 'bg-white/[0.04] border-white/[0.08]' : 'bg-slate-50 border-slate-200'}`

  return (
    <div className={`h-full flex flex-col rounded-2xl overflow-hidden border animate-slideIn ${
      oscuro ? 'bg-[#0A1020] border-white/[0.08]' : 'bg-white border-slate-200 shadow-xl'
    }`}>
      {/* Cabecera del panel */}
      <div className={`p-4 border-b ${oscuro ? 'border-white/[0.06]' : 'border-slate-100'}`}>
        <div className="flex items-center justify-between mb-1">
          <p className={`text-xs uppercase tracking-widest font-bold ${oscuro ? 'text-cyan-400' : 'text-cyan-600'}`}>
            Análisis de Lead
          </p>
          <button onClick={onCerrar}
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs transition-colors
              ${oscuro ? 'hover:bg-white/10 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}>
            ✕
          </button>
        </div>
        <p className={`text-lg font-bold font-display ${oscuro ? 'text-white' : 'text-slate-900'}`}>
          {lead.nombre}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${lead.fuenteColor}`}>
            {lead.fuente}
          </span>
          <BadgeEstado estado={lead.estado} />
          <span className={`text-[10px] ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>{lead.tiempo}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-3">
        {/* Score + Conversión */}
        <div className={tarjeta}>
          <p className={`text-xs font-semibold mb-2 ${oscuro ? 'text-slate-400' : 'text-slate-500'}`}>Lead Score</p>
          <div className="flex items-center gap-3">
            <CircularProgress valor={lead.leadScore} size={72} />
            <div>
              <p className={`text-[11px] ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>Prob. de Conversión</p>
              <p className={`text-2xl font-bold font-mono ${lead.probabilidad >= 80 ? 'text-green-400' : 'text-cyan-400'}`}>
                {lead.probabilidad}%
              </p>
            </div>
          </div>
        </div>

        {/* Modelo recomendado */}
        <div className={`p-3 rounded-xl border ${oscuro ? 'bg-cyan-500/10 border-cyan-500/20' : 'bg-cyan-50 border-cyan-200'}`}>
          <p className={`text-[10px] uppercase tracking-widest font-bold mb-1 ${oscuro ? 'text-cyan-400' : 'text-cyan-600'}`}>
            Modelo Recomendado
          </p>
          <p className={`text-sm font-semibold ${oscuro ? 'text-white' : 'text-slate-900'}`}>
            ⚡ {lead.modelo}
          </p>
        </div>

        {/* Emoción + Intención */}
        <div className={tarjeta}>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className={`text-[10px] font-semibold mb-1 ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>Emoción</p>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                oscuro ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20' : 'bg-cyan-50 text-cyan-700 border-cyan-200'
              }`}>{lead.emocion}</span>
            </div>
            <div>
              <p className={`text-[10px] font-semibold mb-1 ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>Intención</p>
              <BadgeIntencion intencion={lead.intencion} />
            </div>
          </div>
        </div>

        {/* Objeciones */}
        {lead.objeciones.length > 0 ? (
          <div className={`p-3 rounded-xl border ${oscuro ? 'bg-amber-500/10 border-amber-500/20' : 'bg-amber-50 border-amber-200'}`}>
            <p className={`text-xs font-bold mb-1.5 ${oscuro ? 'text-amber-400' : 'text-amber-600'}`}>⚠ Objeciones</p>
            {lead.objeciones.map(o => (
              <p key={o} className={`text-xs ${oscuro ? 'text-amber-300/80' : 'text-amber-700'}`}>• {o}</p>
            ))}
          </div>
        ) : (
          <div className={`p-3 rounded-xl border ${oscuro ? 'bg-green-500/10 border-green-500/20' : 'bg-green-50 border-green-200'}`}>
            <p className={`text-xs font-bold ${oscuro ? 'text-green-400' : 'text-green-600'}`}>✓ Sin objeciones detectadas</p>
          </div>
        )}

        {/* Ahorro */}
        <div className={`p-3 rounded-xl border ${oscuro ? 'bg-green-500/10 border-green-500/20' : 'bg-green-50 border-green-200'}`}>
          <p className={`text-xs font-bold mb-2 ${oscuro ? 'text-green-400' : 'text-green-600'}`}>💰 Ahorro EV Estimado</p>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className={`text-[10px] ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>Mensual</p>
              <p className={`text-sm font-bold ${oscuro ? 'text-green-400' : 'text-green-600'}`}>${lead.ahorroMensual}</p>
            </div>
            <div>
              <p className={`text-[10px] ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>Anual</p>
              <p className={`text-sm font-bold ${oscuro ? 'text-green-400' : 'text-green-600'}`}>${(lead.ahorroMensual * 12).toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Acciones */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <Link href="/"
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:opacity-90 transition-opacity text-center">
            💬 Ver Chat
          </Link>
          <button className={`py-2.5 rounded-xl text-xs font-semibold border transition-all
            ${oscuro ? 'bg-white/[0.06] border-white/10 text-slate-300 hover:bg-white/10' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`}>
            📅 Agendar
          </button>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════
// COMPONENTE PRINCIPAL
// ═══════════════════════════════════════════════════════════════════

export default function SalesDashboard() {
  const [oscuro, setOscuro]           = useState(true)
  const [leadSel, setLeadSel]         = useState<Lead | null>(null)
  const [statsAnim, setStatsAnim]     = useState(false)
  const [filtro, setFiltro]           = useState<'todos' | 'activo' | 'convertido' | 'en_espera'>('todos')
  const [horaActual, setHoraActual]   = useState('')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', oscuro)
  }, [oscuro])

  useEffect(() => {
    const actualizar = () => {
      const ahora = new Date()
      setHoraActual(ahora.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    }
    actualizar()
    const t = setInterval(actualizar, 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    setStatsAnim(true)
  }, [])

  const leadsFiltrados = filtro === 'todos' ? LEADS : LEADS.filter(l => l.estado === filtro)

  const tarjetaBase = `rounded-2xl border p-4 transition-colors ${
    oscuro ? 'bg-[#0A1020] border-white/[0.07]' : 'bg-white border-slate-200 shadow-sm'
  }`

  return (
    <div className={`min-h-screen transition-colors duration-300 ${oscuro ? 'bg-[#030610]' : 'bg-slate-100'}`}>

      {/* ── HEADER ──────────────────────────────────────────────── */}
      <header className={`sticky top-0 z-40 px-6 py-3 border-b flex items-center justify-between ${
        oscuro ? 'bg-[#060816]/90 border-white/[0.06] backdrop-blur-xl' : 'bg-white/90 border-slate-200 backdrop-blur-xl'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-700 flex items-center justify-center text-white font-bold shadow-lg shadow-cyan-500/30 animate-glowRing">
            Q
          </div>
          <div>
            <p className={`text-sm font-bold leading-none font-display ${oscuro ? 'text-white' : 'text-slate-900'}`}>
              Quantum AI
            </p>
            <p className={`text-[9px] uppercase tracking-[0.15em] font-semibold ${oscuro ? 'text-cyan-400' : 'text-cyan-600'}`}>
              Sales Operations Center
            </p>
          </div>
          <div className={`ml-3 px-3 py-1 rounded-full text-[10px] font-semibold border flex items-center gap-1.5 ${
            oscuro ? 'bg-green-500/10 text-green-300 border-green-500/20' : 'bg-green-50 text-green-600 border-green-200'
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Sistema Activo
          </div>
        </div>

        <div className="flex items-center gap-3">
          <p className={`text-xs font-mono hidden sm:block ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>
            {horaActual}
          </p>
          <Link href="/"
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              oscuro ? 'border-cyan-500/30 text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20' : 'border-cyan-300 text-cyan-600 bg-cyan-50 hover:bg-cyan-100'
            }`}>
            💬 Ver Chat IA
          </Link>
          <button onClick={() => setOscuro(!oscuro)}
            className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm transition-all ${
              oscuro ? 'bg-white/10 hover:bg-white/20' : 'bg-slate-100 hover:bg-slate-200'
            }`}>
            {oscuro ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <div className="p-4 sm:p-6 space-y-6 max-w-[1600px] mx-auto">

        {/* ── STATS ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {STATS.map((s, i) => (
            <div key={s.label}
              className={`rounded-2xl border p-4 bg-gradient-to-br ${s.colorBg} ${s.colorBorde} transition-all duration-700 ${
                statsAnim ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-start justify-between mb-3">
                <span className="text-xl">{s.icono}</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  oscuro ? 'bg-white/10 text-slate-300' : 'bg-white text-slate-600'
                }`}>
                  {s.cambio}
                </span>
              </div>
              <p className={`text-2xl font-bold font-mono ${s.colorTexto}`}>
                {s.valor}{s.sufijo}
              </p>
              <p className={`text-xs mt-0.5 ${oscuro ? 'text-slate-500' : 'text-slate-500'}`}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* ── CONTENIDO PRINCIPAL ────────────────────────────────── */}
        <div className={`grid gap-4 ${leadSel ? 'grid-cols-1 lg:grid-cols-[1fr_320px]' : 'grid-cols-1'}`}>

          {/* Columna izquierda */}
          <div className="space-y-4">

            {/* Tabla de leads */}
            <div className={tarjetaBase}>
              <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <div>
                  <h2 className={`text-sm font-bold font-display ${oscuro ? 'text-white' : 'text-slate-900'}`}>
                    Conversaciones Activas
                  </h2>
                  <p className={`text-xs ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>
                    Motor IA procesando {LEADS.filter(l => l.estado === 'activo').length} sesiones en tiempo real
                  </p>
                </div>
                {/* Filtros */}
                <div className={`flex items-center gap-1 p-1 rounded-xl ${oscuro ? 'bg-white/5' : 'bg-slate-100'}`}>
                  {(['todos', 'activo', 'convertido', 'en_espera'] as const).map(f => (
                    <button key={f} onClick={() => setFiltro(f)}
                      className={`px-3 py-1 rounded-lg text-[10px] font-semibold transition-all capitalize ${
                        filtro === f
                          ? oscuro ? 'bg-cyan-500/20 text-cyan-300' : 'bg-white text-cyan-600 shadow-sm'
                          : oscuro ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-600'
                      }`}>
                      {f === 'todos' ? 'Todos' : f === 'activo' ? 'Activos' : f === 'convertido' ? 'Convertidos' : 'En espera'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Lista de leads */}
              <div className="space-y-2">
                {leadsFiltrados.map((lead) => (
                  <button key={lead.id} onClick={() => setLeadSel(leadSel?.id === lead.id ? null : lead)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-200 hover:scale-[1.005] active:scale-[0.99] ${
                      leadSel?.id === lead.id
                        ? oscuro ? 'bg-cyan-500/10 border-cyan-500/30' : 'bg-cyan-50 border-cyan-300'
                        : oscuro ? 'bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]' : 'bg-slate-50 border-slate-200 hover:bg-white'
                    }`}>
                    {/* Score circular */}
                    <CircularProgress valor={lead.leadScore} size={44} />

                    {/* Info principal */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className={`text-sm font-semibold ${oscuro ? 'text-white' : 'text-slate-900'}`}>
                          {lead.nombre}
                        </p>
                        <BadgeEstado estado={lead.estado} />
                        <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-semibold border ${lead.fuenteColor}`}>
                          {lead.fuente}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                        <p className={`text-xs ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>
                          {lead.modelo}
                        </p>
                        <p className={`text-xs ${oscuro ? 'text-slate-600' : 'text-slate-400'}`}>·</p>
                        <p className={`text-xs ${oscuro ? 'text-slate-500' : 'text-slate-400'}`}>
                          {lead.emocion}
                        </p>
                        {lead.objeciones.length > 0 && (
                          <>
                            <p className={`text-xs ${oscuro ? 'text-slate-600' : 'text-slate-400'}`}>·</p>
                            <p className="text-xs text-amber-400">⚠ {lead.objeciones[0]}</p>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Métricas derecha */}
                    <div className="text-right flex-shrink-0 hidden sm:block">
                      <p className={`text-xs font-bold font-mono ${
                        lead.probabilidad >= 80 ? 'text-green-400' : lead.probabilidad >= 60 ? 'text-cyan-400' : 'text-amber-400'
                      }`}>
                        {lead.probabilidad}%
                      </p>
                      <p className={`text-[10px] ${oscuro ? 'text-slate-600' : 'text-slate-400'}`}>conversión</p>
                      <div className="flex items-center justify-end gap-1 mt-0.5">
                        <BadgeIntencion intencion={lead.intencion} />
                      </div>
                      <p className={`text-[10px] mt-0.5 ${oscuro ? 'text-slate-600' : 'text-slate-400'}`}>
                        {lead.tiempo}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Fila inferior: Fuentes + Modelos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Fuentes de leads */}
              <div className={tarjetaBase}>
                <h3 className={`text-xs font-bold mb-3 ${oscuro ? 'text-slate-300' : 'text-slate-700'}`}>
                  Origen de Leads
                </h3>
                <div className="space-y-2.5">
                  {FUENTES.map(f => (
                    <div key={f.nombre}>
                      <div className="flex items-center justify-between mb-1">
                        <p className={`text-xs ${oscuro ? 'text-slate-400' : 'text-slate-600'}`}>{f.nombre}</p>
                        <p className={`text-xs font-bold font-mono ${oscuro ? 'text-white' : 'text-slate-900'}`}>
                          {f.porcentaje}%
                        </p>
                      </div>
                      <div className={`h-1.5 rounded-full overflow-hidden ${oscuro ? 'bg-white/8' : 'bg-slate-100'}`}>
                        <div className="h-full rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${f.porcentaje}%`, background: f.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modelos más consultados */}
              <div className={tarjetaBase}>
                <h3 className={`text-xs font-bold mb-3 ${oscuro ? 'text-slate-300' : 'text-slate-700'}`}>
                  Modelos Más Consultados
                </h3>
                <div className="space-y-2.5">
                  {MODELOS.map(m => {
                    const max = Math.max(...MODELOS.map(x => x.ventas))
                    return (
                      <div key={m.nombre}>
                        <div className="flex items-center justify-between mb-1">
                          <p className={`text-xs ${oscuro ? 'text-slate-400' : 'text-slate-600'}`}>{m.nombre}</p>
                          <p className={`text-xs font-bold font-mono ${oscuro ? 'text-white' : 'text-slate-900'}`}>
                            {m.ventas} consultas
                          </p>
                        </div>
                        <div className={`h-1.5 rounded-full overflow-hidden ${oscuro ? 'bg-white/8' : 'bg-slate-100'}`}>
                          <div className="h-full rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${(m.ventas / max) * 100}%`, background: m.color }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Panel de detalle del lead seleccionado */}
          {leadSel && (
            <div className="h-fit lg:sticky lg:top-20">
              <PanelDetalle
                lead={leadSel}
                oscuro={oscuro}
                onCerrar={() => setLeadSel(null)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}