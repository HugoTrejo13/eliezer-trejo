import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { useContent, useLang } from './i18n.js'
import Sections from './Sections.jsx'

const Planet = lazy(() => import('./Planet.jsx'))

// Cielo nocturno en un canvas: estrellas que titilan y un cometa cada 20 s
function Sky() {
  const ref = useRef()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const tints = ['255,255,255', '207,220,255', '255,240,204']
    let stars = []
    let w = 0
    let h = 0
    let raf = 0
    let last = 0

    const resize = () => {
      if (canvas.clientWidth === w && canvas.clientHeight === h) return
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = Array.from({ length: Math.min(350, Math.round((w * h) / 5500)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.5 + Math.random() ** 2 * 0.9,
        a: 0.3 + Math.random() * 0.6,
        speed: 0.6 + Math.random() * 1.9,
        phase: Math.random() * 6.28,
        tint: tints[Math.floor(Math.random() * 3)],
        glint: Math.random() < 0.06,
      }))
      if (still) draw(0)
    }

    // Pseudoaleatorio por número de cometa: cada uno sale de un lugar distinto
    const rnd = (n, salt) => {
      const x = Math.sin(n * 12.9898 + salt * 78.233) * 43758.5453
      return x - Math.floor(x)
    }

    const comet = (t) => {
      const n = Math.floor((t - 6) / 20)
      const k = (t - 6 - n * 20) / 1.6
      if (t < 6 || k > 1) return
      // Nace en la parte alta derecha y baja en diagonal hacia la izquierda, siempre dentro de la pantalla
      const angle = 0.45 + rnd(n, 1) * 0.35
      const dx = -Math.cos(angle)
      const dy = Math.sin(angle)
      const dist = Math.min(w, h) * 0.9
      const x = w * (0.55 + rnd(n, 2) * 0.4) + dx * dist * k
      const y = h * (0.08 + rnd(n, 3) * 0.22) + dy * dist * k
      const tail = (w < 768 ? 120 : 180) * (1 - 0.3 * k)
      const fade = Math.sin(k * Math.PI)
      const grad = ctx.createLinearGradient(x, y, x - dx * tail, y - dy * tail)
      grad.addColorStop(0, `rgba(255,255,255,${0.9 * fade})`)
      grad.addColorStop(1, 'rgba(160,200,255,0)')
      ctx.strokeStyle = grad
      ctx.lineWidth = 2
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x - dx * tail, y - dy * tail)
      ctx.stroke()
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 7)
      glow.addColorStop(0, `rgba(255,255,255,${fade})`)
      glow.addColorStop(1, 'rgba(160,200,255,0)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(x, y, 7, 0, 6.283)
      ctx.fill()
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        // Titileo: un pulso lento con un parpadeo rápido encima, como las estrellas reales
        const tw = still ? 1 : (0.55 + 0.45 * Math.sin(t * s.speed + s.phase)) * (0.85 + 0.15 * Math.sin(t * s.speed * 3.7 + s.phase * 2))
        ctx.fillStyle = `rgba(${s.tint},${s.a * tw})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, 6.283)
        ctx.fill()
        if (s.glint && tw > 0.85) {
          const len = 3 + s.r * 4
          ctx.strokeStyle = `rgba(${s.tint},${(s.a * (tw - 0.85)) / 0.15})`
          ctx.lineWidth = 0.6
          ctx.beginPath()
          ctx.moveTo(s.x - len, s.y)
          ctx.lineTo(s.x + len, s.y)
          ctx.moveTo(s.x, s.y - len)
          ctx.lineTo(s.x, s.y + len)
          ctx.stroke()
        }
      }
      if (!still) comet(t)
    }

    const loop = (ms) => {
      raf = requestAnimationFrame(loop)
      if (ms - last < 33) return // ~30 fps es suficiente para un fondo
      last = ms
      draw(ms / 1000)
    }

    resize()
    addEventListener('resize', resize)
    if (!still) raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="stars" aria-hidden="true" />
}

const KONAMI = 'ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a'

// Modo Super: Konami code con teclado o 7 toques seguidos a RINGS (celular). Se repite para apagarlo
function useSuper() {
  const [toggles, setToggles] = useState(0)
  const on = toggles % 2 === 1
  const toggle = useCallback(() => setToggles((n) => n + 1), [])

  useEffect(() => {
    let keys = []
    const onKey = (e) => {
      if (e.target.matches?.('input, textarea')) return
      keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-10)
      if (keys.join() === KONAMI) {
        keys = []
        toggle()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [toggle])

  // El acento de todo el sitio pasa a dorado (clase .super en index.css)
  useEffect(() => {
    document.documentElement.classList.toggle('super', on)
  }, [on])

  // Chispas doradas que siguen al mouse
  useEffect(() => {
    if (!on || !matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    let last = 0
    const onMove = (e) => {
      if (e.timeStamp - last < 40) return
      last = e.timeStamp
      const spark = document.createElement('span')
      spark.className = 'spark'
      spark.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.random() * 40 - 20}px;--dy:${10 + Math.random() * 30}px`
      spark.onanimationend = () => spark.remove()
      document.body.append(spark)
    }
    addEventListener('pointermove', onMove)
    return () => removeEventListener('pointermove', onMove)
  }, [on])

  return { on, toggles, toggle }
}

const pad = (n, size = 3) => String(n).padStart(size, '0')
const clock = (s) => `${Math.floor(s / 60)}:${pad(s % 60, 2)}`

function Hud({ rings, onSuper, paused }) {
  const [seconds, setSeconds] = useState(0)
  const taps = useRef({ n: 0, last: 0 })
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [paused])

  // 7 toques seguidos (las 7 Chaos Emeralds) activan el modo Super
  const tap = (e) => {
    const t = taps.current
    t.n = e.timeStamp - t.last < 800 ? t.n + 1 : 1
    t.last = e.timeStamp
    if (t.n === 7) {
      t.n = 0
      onSuper()
    }
  }

  return (
    <div className="flex items-center gap-4 whitespace-nowrap font-pixel text-[0.5625rem] sm:gap-6 sm:text-[0.625rem]" aria-hidden="true">
      <span onClick={tap} className="-my-2 touch-manipulation py-2 select-none"><span className="text-gold">RINGS</span> {pad(rings)}</span>
      <span><span className="text-gold">TIME</span> {clock(seconds)}</span>
    </div>
  )
}

// Letrero de fin de nivel: gira rápido, frena y cae en el otro idioma (EN al frente, ES atrás).
// El sitio cambia cuando se detiene; SPIN_MS es la misma duración que .lang-plate en index.css
const SPIN_MS = 1200

function LangSign() {
  const { lang, setLang } = useLang()
  const { ui } = useContent()
  const [angle, setAngle] = useState(lang === 'es' ? 180 : 0)
  const spinning = useRef(false)

  const spin = () => {
    if (spinning.current) return
    const next = lang === 'en' ? 'es' : 'en'
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAngle((a) => a + 180)
      setLang(next)
      return
    }
    spinning.current = true
    setAngle((a) => a + 1260) // 3.5 vueltas: siempre cae en la otra cara
    setTimeout(() => {
      spinning.current = false
      setLang(next)
    }, SPIN_MS)
  }

  return (
    <button
      type="button"
      onClick={spin}
      aria-label={ui.switchLang}
      title={ui.switchLang}
      lang={lang === 'en' ? 'es' : 'en'}
      className="lang-sign rounded-lg p-1 focus-visible:outline-2 focus-visible:outline-gold"
    >
      <span className="lang-plate" style={{ transform: `rotateY(${angle}deg)` }} aria-hidden="true">
        <span>EN</span>
        <span>ES</span>
      </span>
    </button>
  )
}

function Navbar({ rings, onSuper, paused, onPause }) {
  const { profile, nav, ui } = useContent()
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label={ui.mainNav}>
        <a href="#top" className="flex items-center gap-2.5 font-bold tracking-tight" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" className="size-6" />
          {profile.name}
        </a>

        <div className="flex items-center gap-2 lg:gap-7">
          <ul className="hidden items-center gap-7 text-sm text-muted lg:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition-colors hover:text-ink">{item.label}</a>
              </li>
            ))}
          </ul>

          <LangSign />

          <button
            className="grid size-11 place-items-center rounded-lg lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? ui.closeMenu : ui.openMenu}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 pb-2.5 sm:px-6">
        <Hud rings={rings} onSuper={onSuper} paused={paused} />
        <button
          type="button"
          onClick={onPause}
          aria-label={paused ? ui.resume : ui.pause}
          title={paused ? ui.resume : ui.pause}
          className="-my-2 inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-ink hover:text-gold"
        >
          <svg viewBox="0 0 16 16" className="size-3 text-gold" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M3 1l11 7-11 7Z' : 'M2 1h4v14H2zM10 1h4v14h-4z'} />
          </svg>
          {paused ? ui.resume : ui.pause}
        </button>
      </div>

      {open && (
        <ul id="mobile-menu" className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-line bg-bg px-4 py-2 lg:hidden">
          {nav.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="block py-3 text-lg" onClick={() => setOpen(false)}>{item.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

// Anillo de Sonic arriba de la línea del hero: se balancea y con clic se recoge (+1 RINGS) y reaparece
function RailRing({ onCollect }) {
  const [pops, setPops] = useState(0)
  const last = useRef(-Infinity)
  return (
    <span
      key={pops}
      aria-hidden="true"
      onClick={(e) => {
        if (e.timeStamp - last.current < 1200) return
        last.current = e.timeStamp
        setPops(pops + 1)
        onCollect()
      }}
      className={`rail-ring ${pops ? 'coin-got' : ''}`}
    >
      <svg viewBox="0 0 32 36">
        <ellipse cx="16" cy="18" rx="12" ry="14" fill="none" stroke="#a8740a" strokeWidth="7.5" />
        <ellipse cx="16" cy="18" rx="12" ry="14" fill="none" stroke="#ffc93c" strokeWidth="5" />
        <path d="M8.6 11 Q7 16 8 22" fill="none" stroke="#fff6cc" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  )
}

// En pantallas grandes (xl) el planeta ocupa todo el alto bajo el header y su columna llega al borde derecho, como en el de César
function Hero({ onCollect, superMode, paused }) {
  const { profile, ui } = useContent()
  return (
    <section
      id="top"
      className="relative mx-auto grid max-w-6xl items-center gap-2 px-4 pt-28 pb-6 sm:gap-8 sm:px-6 sm:pb-12 lg:min-h-svh lg:grid-cols-[1.1fr_1fr] xl:max-w-none xl:grid-cols-[36rem_1fr] xl:pt-24 xl:pr-0 xl:pb-0 xl:pl-[calc(50%-34.5rem)]"
    >
      <div className="flex justify-center gap-5 lg:justify-start">
        <div className="hidden flex-col items-center lg:flex" aria-hidden="true">
          <RailRing onCollect={onCollect} />
          <span className="h-64 w-1 bg-gradient-to-b from-sonic to-transparent" />
        </div>

        <div className="min-w-0 text-center lg:text-left">
          {/* Como César pero invertido: saludo dorado (como los anillos) y el nombre completo con letras tipo logo de Sonic */}
          <h1 className="text-[clamp(2rem,11vw,3rem)] font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[min(6.2vw,4.5rem)]">
            <span className="text-gold">{ui.hello}</span>{' '}
            <span className="sonic-letters">
              Hugo
              <br />
              Eliezer Trejo
            </span>
          </h1>
          <p className="ribbon mt-4 max-w-[min(100%,16rem)] text-center text-[0.5625rem] text-balance sm:max-w-[min(100%,24rem)] sm:text-[0.625rem]">{profile.role}</p>

          <div className="mx-auto mt-6 grid max-w-xs grid-cols-2 items-center gap-3 max-sm:text-sm lg:mx-0 lg:mt-8 lg:flex lg:max-w-none lg:flex-wrap">
            <a href="#projects" className="rounded-xl bg-gold px-4 py-3 sm:px-5 font-semibold text-bg transition hover:brightness-110">{ui.viewProjects}</a>
            <a href="#contact" className="rounded-xl border border-line px-4 py-3 sm:px-5 font-semibold transition hover:border-grass hover:text-grass">{ui.contactMe}</a>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted sm:gap-x-5 lg:justify-start">
            <a href={profile.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">GitHub</a>
            <span className="hidden text-line sm:inline" aria-hidden="true">/</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">LinkedIn</a>
            <span className="hidden text-line sm:inline" aria-hidden="true">/</span>
            <a href={profile.credly} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">{ui.credly}</a>
          </div>
        </div>
      </div>

      {/* En celular, un poco más alto que ancho: así FitWidth acerca la cámara hasta el límite de los lados sin cortar nada */}
      <div
        className="planet-glow relative -mx-4 aspect-[20/21] sm:-mx-6 sm:aspect-auto sm:h-[28rem] lg:h-[36rem] xl:mx-0 xl:h-[calc(100svh-6rem)] xl:min-h-[30rem]"
        role="img"
        aria-label={ui.planet}
      >
        <Suspense
          fallback={
            <div className="grid h-full place-items-center" style={{ perspective: 600 }}>
              <img src="/favicon.svg" alt="" className="ring-spin size-24" />
            </div>
          }
        >
          <Planet onCollect={onCollect} superMode={superMode} paused={paused} />
        </Suspense>
      </div>
    </section>
  )
}

function Footer() {
  const { profile } = useContent()
  return (
    <footer className="border-t border-line">
      <div className="checker h-3 opacity-60" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col gap-3 py-8 pr-16 pl-4 text-sm text-muted sm:pr-20 sm:pl-6 md:flex-row md:items-center md:justify-between">
        <p>© 2027 {profile.fullName}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          <a href={`mailto:${profile.email}`} className="w-full hover:text-ink sm:w-auto">{profile.email}</a>
          <a href={profile.linkedin} className="hover:text-ink">LinkedIn</a>
          <a href={profile.github} className="hover:text-ink">GitHub</a>
          <a href={profile.credly} className="hover:text-ink">Credly</a>
        </div>
      </div>
    </footer>
  )
}

// Resorte de Sonic: aparece al pasar el hero y te regresa arriba
function Spring() {
  const { ui } = useContent()
  const [show, setShow] = useState(false)
  const [jumps, setJumps] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting))
    io.observe(document.getElementById('top'))
    return () => io.disconnect()
  }, [])

  return (
    <button
      type="button"
      aria-label={ui.backToTop}
      inert={!show}
      onClick={() => {
        setJumps(jumps + 1)
        setTimeout(() => scrollTo({ top: 0 }), 120) // primero se comprime, luego sale disparado
      }}
      className={`spring fixed right-3 bottom-3 z-30 grid size-11 place-items-center rounded-2xl border border-line bg-surface/90 shadow-lg shadow-black/30 backdrop-blur motion-safe:transition sm:right-6 sm:bottom-6 sm:size-12 ${show ? '' : 'translate-y-4 opacity-0'}`}
    >
      <svg key={jumps} viewBox="0 0 32 36" className={`size-8 overflow-visible ${jumps ? 'boing' : ''}`} aria-hidden="true">
        <rect x="5" y="29" width="22" height="6" rx="1.5" fill="#6b7388" />
        <path className="spring-coil" d="M9 28 23 25 9 22 23 19 9 16 23 13" fill="none" stroke="#c9cfdf" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <g className="spring-plate">
          <rect x="3" y="6" width="26" height="7" rx="2" fill="#e0242c" />
          <rect x="5" y="7" width="22" height="2" rx="1" fill="#ff7a7f" />
        </g>
      </svg>
    </button>
  )
}

// 404: cualquier otra ruta es GAME OVER, con la cuenta de CONTINUE de Sonic 1
export function GameOver() {
  const { ui } = useContent()
  const [count, setCount] = useState(9)
  useEffect(() => {
    if (count === 0) {
      location.replace('/')
      return
    }
    const id = setTimeout(() => setCount(count - 1), count === 9 ? 2000 : 1000)
    return () => clearTimeout(id)
  }, [count])

  return (
    <>
      <Sky />
      <main className="grid min-h-svh place-items-center overflow-hidden px-4 text-center">
        <div>
          <h1 className="game-over font-pixel text-4xl leading-tight text-gold sm:text-6xl">
            <span>GAME</span> <span>OVER</span>
          </h1>
          <p className="act-clear mt-12 font-pixel text-xs sm:text-sm" style={{ animationDelay: '1s' }}>
            CONTINUE? <span className="text-gold">{count}</span>
          </p>
          <a href="/" className="mt-8 inline-block rounded-xl bg-gold px-6 py-3 font-pixel text-xs text-bg transition hover:brightness-110">
            CONTINUE
          </a>
          <p className="mt-10 text-sm break-all text-muted">
            {ui.notFound} <code>{location.pathname}</code>
          </p>
        </div>
      </main>
      <div className="checker fixed inset-x-0 bottom-0 h-3 opacity-60" aria-hidden="true" />
    </>
  )
}

export default function App() {
  const [rings, setRings] = useState(0)
  const collect = useCallback(() => setRings((r) => r + 1), [])
  const superMode = useSuper()
  const { ui } = useContent()

  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setPaused(preference.matches)
    preference.addEventListener('change', syncMotion)
    return () => preference.removeEventListener('change', syncMotion)
  }, [])

  // Al volver desde un caso, el navegador puede buscar el ancla antes de montar React.
  useEffect(() => {
    const section = document.getElementById(location.hash.slice(1))
    section?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Sky />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-gold focus:px-3 focus:py-2 focus:text-bg">
        {ui.skip}
      </a>
      <Navbar rings={rings} onSuper={superMode.toggle} paused={paused} onPause={() => setPaused((value) => !value)} />
      <p role="status" className="pointer-events-none fixed inset-x-0 top-28 z-50 text-center font-pixel text-xs text-gold sm:text-sm">
        {superMode.toggles > 0 && (
          <span key={superMode.toggles} className="toast inline-block rounded-lg border border-gold/40 bg-bg/85 px-4 py-2.5">
            {superMode.on ? 'SUPER MODE!' : 'SUPER MODE OFF'}
          </span>
        )}
      </p>
      <main id="main" className="overflow-x-clip">
        <Hero onCollect={collect} superMode={superMode.on} paused={paused} />
        <Sections />
      </main>
      <Footer />
      <Spring />
    </>
  )
}
