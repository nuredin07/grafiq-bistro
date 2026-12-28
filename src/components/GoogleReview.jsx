import { ArrowRight, Star } from 'lucide-react'
import { UI } from '../data/menu'

const REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJbcUMYQAVVBMRMKqR9wE94AU'

const GoogleG = () => (
  <svg viewBox="0 0 48 48" className="size-7" aria-hidden>
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
)

// Gold-framed plaque at the top of the hero, linking to the Google review form
export default function GoogleReview({ lang }) {
  return (
    <a
      href={REVIEW_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="anim-up group relative z-10 mx-auto mb-10 block max-w-md rounded-3xl border border-gold2/70 p-1.5 text-left shadow-[0_20px_50px_-20px_rgba(0,0,0,.7)] transition duration-500 hover:-translate-y-1 hover:border-gold2 hover:shadow-[0_18px_50px_-14px_rgba(230,196,124,.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold2"
    >
      <span className="relative flex items-center gap-3 overflow-hidden rounded-[1.1rem] border border-gold2/35 bg-wine/85 px-3 py-3 sm:gap-4 sm:px-4">
        {/* Light sweep on hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold2/20 to-transparent transition duration-1000 group-hover:translate-x-full"
        />

        {/* Google mark on an eight-point star medallion */}
        <span className="relative grid size-16 flex-none place-items-center">
          <span aria-hidden className="absolute inset-2 rounded-md bg-gradient-to-br from-gold to-gold2 transition duration-700 group-hover:rotate-90" />
          <span aria-hidden className="absolute inset-2 rotate-45 rounded-md bg-gradient-to-br from-gold2 to-gold transition duration-700 group-hover:rotate-[135deg]" />
          <span className="relative grid size-11 place-items-center rounded-full bg-card">
            <GoogleG />
          </span>
        </span>

        <span className="relative min-w-0 flex-1">
          <span aria-hidden className="flex gap-1 text-gold2">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star
                key={i}
                size={15}
                fill="currentColor"
                className="transition duration-300 group-hover:scale-125"
                style={{ transitionDelay: `${i * 60}ms` }}
              />
            ))}
          </span>
          <span className="mt-1 block font-serif text-xl font-semibold leading-tight text-cream sm:text-2xl">
            {UI.reviewH[lang]}
          </span>
          <span className="mt-0.5 block text-[13px] leading-snug text-[#eadfc8]">{UI.reviewCta[lang]}</span>
        </span>

        <span
          aria-hidden
          className="relative hidden size-10 flex-none place-items-center rounded-full border min-[420px]:grid border-gold2/60 text-gold2 transition duration-500 group-hover:bg-gold2 group-hover:text-wine"
        >
          <ArrowRight size={18} />
        </span>
      </span>
    </a>
  )
}
