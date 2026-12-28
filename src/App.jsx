
import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Clock, Instagram, MapPin, Phone } from 'lucide-react'

import { CATS, LANGS, UI } from './data/menu'
import GoogleReview from './components/GoogleReview'
import Header from './components/Header'
import ItemCard from './components/ItemCard'
import { Divider, Lantern, Rosette, Tulip } from './components/Ornaments'

// ============ CONTACT DETAILS ============
const PHONE = '+389 76 359 290'
const INSTAGRAM = 'bistroturkishrestorancair'
const ADDRESS = 'Ul. Kemal Sejfula br. 2b, Čair'
const CITY = 'Skopje, North Macedonia'
const IG_URL = `https://www.instagram.com/${INSTAGRAM}/`
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Kemal Sejfula 2b, Čair, Skopje, North Macedonia')}`

const loadLang = () => {
  try {
    const n = Number(localStorage.getItem('lang'))
    return n >= 0 && n <= 3 ? n : 0
  } catch {
    return 0
  }
}

// Smooth scrolling
let raf = 0

const stopScroll = () => cancelAnimationFrame(raf)

function glideTo(y) {
  stopScroll()

  const start = window.scrollY
  const dist = y - start
  const ms = Math.min(1000, Math.max(450, Math.abs(dist) * 0.45))
  const t0 = performance.now()

  const ease = (t) =>
    t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2

  const step = (now) => {
    const p = Math.min(1, (now - t0) / ms)

    window.scrollTo(0, start + dist * ease(p))

    if (p < 1) {
      raf = requestAnimationFrame(step)
    }
  }

  raf = requestAnimationFrame(step)

  return ms
}

// Reveal animation: adds .in when scrolled into view; children with
// .stagger fade up one after another (see index.css)
function Reveal({ children }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    )

    io.observe(el)

    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${on ? 'in' : ''}`}>
      {children}
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState(loadLang)
  const [contentLang, setContentLang] = useState(lang)
  const [fading, setFading] = useState(false)

  const [active, setActive] = useState(CATS[0].id)
  const [showTop, setShowTop] = useState(false)

  const lockUntil = useRef(0)
  const timer = useRef(null)

  const t = (key) => UI[key][contentLang]

  // Language switching
  const changeLang = (l) => {
    if (l === lang) return

    setLang(l)
    setFading(true)

    if (timer.current) {
      window.clearTimeout(timer.current)
    }

    timer.current = window.setTimeout(() => {
      setContentLang(l)

      try {
        localStorage.setItem('lang', String(l))
      } catch {
        // Ignore storage errors
      }

      requestAnimationFrame(() => {
        requestAnimationFrame(() => setFading(false))
      })
    }, 160)
  }

  useEffect(() => {
    document.documentElement.lang = LANGS[contentLang].code
    document.title = UI.title[contentLang]
  }, [contentLang])

  // Navigate to category
  const goTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return

    setActive(id)

    const headerH =
      document.querySelector('header')?.offsetHeight ?? 110

    const ms = glideTo(
      el.getBoundingClientRect().top + window.scrollY - headerH - 8
    )

    lockUntil.current = Date.now() + ms + 100
  }

  // Scroll tracking
  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600)
    }

    onScroll()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', stopScroll, { passive: true })
    window.addEventListener('touchstart', stopScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            entry.isIntersecting &&
            Date.now() > lockUntil.current
          ) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-30% 0px -60% 0px' }
    )

    CATS.forEach((category) => {
      const el = document.getElementById(category.id)
      if (el) io.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', stopScroll)
      window.removeEventListener('touchstart', stopScroll)

      io.disconnect()
      stopScroll()

      if (timer.current) {
        window.clearTimeout(timer.current)
      }
    }
  }, [])

  const contactCard =
    'stagger group flex h-full flex-col items-center gap-3 rounded-2xl border border-gold2/30 bg-white/5 px-6 py-8 text-center backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-gold2 hover:bg-white/10 hover:shadow-[0_10px_40px_-10px_rgba(230,196,124,.45)]'

  const iconRing =
    'grid size-14 place-items-center rounded-full border border-gold2/60 text-gold2 transition duration-500 group-hover:rotate-[360deg] group-hover:bg-gold2 group-hover:text-wine'

  return (
    <>
      <Header
        lang={lang}
        contentLang={contentLang}
        active={active}
        onLang={changeLang}
        onNav={goTo}
      />

      <div
        className={`will-change-[opacity] transition-[opacity,transform] ease-[cubic-bezier(.4,0,.2,1)] ${
          fading
            ? 'translate-y-1 opacity-0 duration-150'
            : 'translate-y-0 opacity-100 duration-300'
        }`}
      >
        <main id="top">
          {/* Hero */}
          <div className="pattern relative overflow-hidden bg-wine px-5 pb-24 pt-10 text-center text-cream">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(155,28,46,.85),transparent_65%)]"
            />

            <Lantern className="absolute left-[6%] top-0 hidden sm:block" cord={70} />
            <Lantern className="absolute left-[16%] top-0 hidden scale-75 lg:block" cord={30} delay="-1.6s" />
            <Lantern className="absolute right-[16%] top-0 hidden scale-75 lg:block" cord={40} delay="-2.4s" />
            <Lantern className="absolute right-[6%] top-0 hidden sm:block" cord={85} delay="-.8s" />

            <GoogleReview lang={contentLang} />

            <div className="relative mx-auto max-w-xl">
              <Rosette className="spin-slow pointer-events-none absolute left-1/2 top-1/2 -z-0 size-[30rem] -translate-x-1/2 -translate-y-1/2 opacity-25 sm:size-[38rem]" />

              {/* Ottoman arch frame */}
              <div className="anim-up relative rounded-t-[999px] border border-gold2/70 p-2">
                <div className="rounded-t-[999px] border border-gold2/40 bg-wine/70 px-6 pb-14 pt-24 shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)] backdrop-blur-[2px]">
                  <Tulip className="float mx-auto text-gold2" size={40} />

                  <p
                    className="anim-up mt-4 text-xs font-semibold uppercase tracking-[.45em] text-turq"
                    style={{ animationDelay: '.15s' }}
                  >
                    Turkish Restaurant
                  </p>

                  <h1
                    className="anim-up shimmer-text pb-2 font-serif text-7xl font-semibold italic sm:text-8xl"
                    style={{ animationDelay: '.3s' }}
                  >
                    Bistro
                  </h1>

                  <Divider className="anim-up" />

                  <p
                    className="anim-up mx-auto mb-8 mt-5 max-w-[34ch] font-serif text-2xl text-[#eadfc8]"
                    style={{ animationDelay: '.45s' }}
                  >
                    {t('tag')}
                  </p>

                  <a
                    href="#soups"
                    onClick={(e) => {
                      e.preventDefault()
                      goTo('soups')
                    }}
                    style={{ animationDelay: '.6s' }}
                    className="anim-up group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold to-gold2 px-8 py-3.5 font-semibold text-wine shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:shadow-gold2/40"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition duration-700 group-hover:translate-x-full" />
                    <span className="relative">{t('cta')}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-ornament bg-wine" aria-hidden />

          {/* About */}
          <section className="mx-auto max-w-2xl px-5 pb-6 pt-16 text-center">
            <Reveal>
              <div className="stagger">
                <Divider />
              </div>
              <h2 className="stagger mt-4 font-serif text-4xl text-burg sm:text-5xl" style={{ '--i': 1 }}>
                {t('aboutH')}
              </h2>

              <p className="stagger mt-4 text-mute" style={{ '--i': 2 }}>
                {t('aboutP')}
              </p>
            </Reveal>
          </section>

          {/* Menu categories */}
          <div className="mx-auto max-w-6xl px-5">
            {CATS.map((category, index) => (
              <section
                key={category.id}
                id={category.id}
                className="pt-14"
              >
                <Reveal>
                  <h2
                    className={`stagger flex items-center gap-4 font-serif text-4xl sm:text-5xl ${
                      index % 2 ? 'text-teal' : 'text-burg'
                    }`}
                  >
                    <Tulip className="flex-none text-gold" size={30} />
                    {category.title[contentLang]}

                    <span className="rule h-px flex-1 bg-gradient-to-r from-gold via-turq/50 to-transparent" />
                  </h2>

                  <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {category.items.map((item, i) => (
                      <ItemCard
                        key={item.id}
                        item={item}
                        lang={contentLang}
                        index={i + 1}
                      />
                    ))}
                  </ul>
                </Reveal>
              </section>
            ))}
          </div>
        </main>

        {/* Contact */}
        <section className="relative mt-24 overflow-hidden bg-teal text-cream">
          <div className="border-ornament rotate-180 bg-cream" aria-hidden />
          <div className="pattern py-20">
            <Reveal>
              <div className="mx-auto max-w-6xl px-5">
                <div className="stagger text-center">
                  <Divider />
                  <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                    {t('ctH')}
                  </h2>
                </div>

                <div className="mt-10 grid gap-5 sm:grid-cols-3">
                  <a
                    href={MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={contactCard}
                    style={{ '--i': 1 }}
                  >
                    <span className={iconRing}><MapPin size={24} /></span>
                    <h3 className="font-serif text-2xl text-gold2">{t('addr')}</h3>
                    <p>
                      {ADDRESS}
                      <br />
                      {CITY}
                    </p>
                  </a>

                  <div className={contactCard} style={{ '--i': 2 }}>
                    <span className={iconRing}><Clock size={24} /></span>
                    <h3 className="font-serif text-2xl text-gold2">{t('hrsH')}</h3>
                    <p>{t('hrs')}</p>
                  </div>

                  <div className={contactCard} style={{ '--i': 3 }}>
                    <span className={iconRing}><Phone size={24} /></span>
                    <h3 className="font-serif text-2xl text-gold2">{t('phone')}</h3>
                    <a
                      href={`tel:${PHONE.replace(/\s/g, '')}`}
                      className="text-lg font-medium transition hover:text-gold2"
                    >
                      {PHONE}
                    </a>
                    <a
                      href={IG_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-gold2/50 px-4 py-1.5 text-sm transition hover:border-transparent hover:bg-gradient-to-r hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af] hover:text-white"
                    >
                      <Instagram size={16} />
                      @{INSTAGRAM}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-wine text-center text-sm text-[#d9ccb3]">
          <div className="border-ornament rotate-180 bg-teal" aria-hidden />
          <div className="px-5 py-10">
            <Tulip className="mx-auto text-gold2" size={28} />
            <b className="shimmer-text mt-2 block font-serif text-3xl italic">
              Bistro
            </b>

            <p className="mt-2">{t('foot')}</p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <a
                href={`tel:${PHONE.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-1.5 transition hover:text-gold2"
              >
                <Phone size={14} /> {PHONE}
              </a>
              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-gold2"
              >
                <Instagram size={14} /> @{INSTAGRAM}
              </a>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-gold2"
              >
                <MapPin size={14} /> {ADDRESS}, {CITY}
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Back to top */}
      <button
        onClick={() => glideTo(0)}
        aria-label="Back to top"
        className={`fixed bottom-4 right-4 z-30 grid size-12 place-items-center rounded-full border border-gold2 bg-wine text-gold2 shadow-lg shadow-black/30 transition duration-300 hover:bg-gold2 hover:text-wine ${
          showTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp size={20} />
      </button>
    </>
  )
}
