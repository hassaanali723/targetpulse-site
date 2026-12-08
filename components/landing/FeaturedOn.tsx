'use client'

// "Featured on": every launch-directory badge (lib/featuredBadges.ts) in one section above the FAQ on the home page.
// Closed, about three rows of badges show and the rest sit under a fade. The button (or tabbing into a badge) opens
// the full grid. Every badge is always in the server-rendered HTML and never display:none, because the directories'
// checkers look for their badge and link on our page.
// Styles: app/globals.css, the .fo-* rules.
import { useState } from 'react'
import { ChevronDown, Rocket, Award, BadgeCheck } from 'lucide-react'
import { FEATURED_BADGES } from '@/lib/featuredBadges'

// Badge images load only when the section scrolls into view. The link and image URLs stay as issued.
const lazy = (html: string) => html.replace(/<img(?![^>]*\sloading=)/g, '<img loading="lazy" decoding="async"')

export default function FeaturedOn() {
  const [open, setOpen] = useState(false)

  return (
    <section
      id="featured-on"
      data-fo-open={open ? '' : undefined}
      aria-labelledby="fo-heading"
      className="cv-section max-w-6xl mx-auto px-6 py-20 md:py-24"
    >
      <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 md:p-10">
        <div className="grid md:grid-cols-[auto_minmax(0,1fr)] gap-6 md:gap-10 items-center">
          {/* A fanned stack of three badge cards. Decorative, so no count to keep up to date. */}
          <div aria-hidden="true" className="relative mx-auto md:mx-0 w-48 h-28">
            <div className="absolute left-0 top-6 w-20 h-20 rounded-2xl bg-white border border-slate-200 shadow-sm -rotate-12 grid place-items-center">
              <Award className="w-8 h-8 text-amber-500" strokeWidth={2} />
            </div>
            <div className="absolute right-0 top-6 w-20 h-20 rounded-2xl bg-white border border-slate-200 shadow-sm rotate-12 grid place-items-center">
              <BadgeCheck className="w-8 h-8 text-emerald-500" strokeWidth={2} />
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[5.5rem] h-[5.5rem] rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-600/30 grid place-items-center">
              <Rocket className="w-10 h-10 text-white" strokeWidth={2} />
            </div>
          </div>
          <div>
            <h2 id="fo-heading" className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Giggal.ai is featured on launch directories
            </h2>
            <p className="mt-3 text-base text-slate-600">
              The email verifier is listed on these launch directories and SaaS directories.
            </p>
          </div>
        </div>

        <div
          id="fo-wall"
          className="fo-clip mt-8 md:mt-10"
          onFocus={(e) => {
            // Keyboard users tabbing into a badge get the full grid, so focus never lands on a hidden badge.
            if ((e.target as HTMLElement).matches?.(':focus-visible')) setOpen(true)
          }}
        >
          <div className="fo-grid p-1">
            {FEATURED_BADGES.map((badge, i) => (
              <div key={i} className="fo-tile" dangerouslySetInnerHTML={{ __html: lazy(badge) }} />
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => {
              if (open) document.getElementById('featured-on')?.scrollIntoView({ block: 'start' })
              setOpen((o) => !o)
            }}
            aria-expanded={open}
            aria-controls="fo-wall"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-sm font-bold text-white transition-colors"
          >
            {open ? 'Show fewer' : 'Show all directories'}
            <ChevronDown className="fo-chevron w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
