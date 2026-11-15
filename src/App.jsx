
import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'

import { CATS, LANGS, UI } from './data/menu.TS'
import Header from './components/Header'
import ItemCard from './components/ItemCard'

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

// Reveal animation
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
    <div
      ref={ref}
      className={`transition duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
        on
          ? 'translate-y-0 opacity-100'
          : 'translate-y-4 opacity-0'
      }`}
    >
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

  const gold = 'text-[#e2bd75]'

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
          <div className="pattern bg-[#5a1722] px-5 py-24 text-center text-cream">
            <div className="mx-auto max-w-xl border border-gold bg-[#3a0a12]/70 px-6 py-14 outline outline-1 outline-offset-8 outline-gold/40">
              <h1 className="font-serif text-7xl font-semibold italic sm:text-8xl">
                Bistro
              </h1>

              <p className="mx-auto mb-7 mt-4 max-w-[34ch] font-serif text-2xl text-[#eadfc8]">
                {t('tag')}
              </p>

              <a
                href="#soups"
                onClick={(e) => {
                  e.preventDefault()
                  goTo('soups')
                }}
                className="inline-block bg-gold px-7 py-3.5 font-semibold text-black transition hover:-translate-y-0.5"
              >
                {t('cta')}
              </a>
            </div>
          </div>

          {/* About */}
          <section className="mx-auto max-w-2xl px-5 pb-6 pt-16 text-center">
            <h2 className="font-serif text-4xl text-burg">
              {t('aboutH')}
            </h2>

            <p className="mt-4 text-mute">
              {t('aboutP')}
            </p>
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
                    className={`flex items-center gap-4 font-serif text-4xl sm:text-5xl ${
                      index % 2 ? 'text-forest' : 'text-burg'
                    }`}
                  >
                    {category.title[contentLang]}

                    <span className="h-px flex-1 bg-gradient-to-r from-gold to-transparent" />
                  </h2>

                  <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {category.items.map((item) => (
                      <ItemCard
                        key={item.id}
                        item={item}
                        lang={contentLang}
                      />
                    ))}
                  </ul>
                </Reveal>
              </section>
            ))}
          </div>
        </main>

        {/* Contact */}
        <section className="pattern mt-20 bg-forest py-16 text-cream">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="mb-6 font-serif text-4xl">
              {t('ctH')}
            </h2>

            <div className="grid gap-7 sm:grid-cols-3">
              <div>
                <h3 className={`font-serif text-2xl ${gold}`}>
                  {t('addr')}
                </h3>
                <p>Rruga Shembull 1, 1000 Skopje</p>
              </div>

              <div>
                <h3 className={`font-serif text-2xl ${gold}`}>
                  {t('hrsH')}
                </h3>
                <p>{t('hrs')}</p>
              </div>

              <div>
                <h3 className={`font-serif text-2xl ${gold}`}>
                  {t('phone')}
                </h3>
                <p>+389 70 000 000</p>
                <p>@bistro.restaurant</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#5a1722] px-5 py-7 text-center text-sm text-[#d9ccb3]">
          <b className="block font-serif text-2xl text-cream">
            Bistro
          </b>

          {t('foot')}
        </footer>
      </div>

      {/* Back to top */}
      <button
        onClick={() => glideTo(0)}
        aria-label="Back to top"
        className={`fixed bottom-4 right-4 z-30 grid size-12 place-items-center rounded-full border border-gold bg-[#5a1722] text-cream transition duration-300 ${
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
