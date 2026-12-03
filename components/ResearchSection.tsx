'use client'

import TypewriterTitle from './TypewriterTitle'
import { useLanguage } from '@/contexts/LanguageContext'

/** Nama ilmiah (spesies) dicetak miring. */
export function Species({ text }: { text: string }) {
  return (
    <>
      {text.split(/(Persea americana|Oryctolagus cuniculus)/).map((part, i) =>
        i % 2 === 1 ? <em key={i}>{part}</em> : part
      )}
    </>
  )
}

export default function ResearchSection() {
  const { t } = useLanguage()

  return (
    <section id="research" className="relative py-24 px-4 md:px-8 overflow-hidden font-sans">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.1] z-0">
        <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2" />
          <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2" />
          <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)] mb-4 font-semibold">{t('research.label')}</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            <TypewriterTitle text={t('research.title')} />
          </h2>
        </div>

        <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="inline-block px-3 py-1.5 rounded-full bg-emerald-500 text-white text-[11px] font-bold tracking-[0.2em] mb-6">
                {t('research.name')}
              </span>
              <p className="text-[10px] tracking-widest uppercase font-semibold text-[var(--muted)] mb-2">{t('research.titleLabel')}</p>
              <h3 className="text-xl md:text-2xl font-bold leading-snug text-[var(--foreground)] mb-6">
                <Species text={t('research.judul')} />
              </h3>
              <p className="text-[10px] tracking-widest uppercase font-semibold text-[var(--muted)] mb-2">{t('research.fieldLabel')}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {t('research.fields').split('|').map((f) => (
                  <span key={f} className="px-3 py-1.5 rounded-full bg-[var(--background)] border border-[var(--card-border)] text-xs font-semibold text-[var(--foreground)]">{f}</span>
                ))}
              </div>
              <p className="text-sm leading-relaxed text-[var(--muted)] mb-6 sm:text-justify">{t('research.desc')}</p>
              <p className="text-[10px] tracking-widest uppercase font-semibold text-[var(--muted)] mb-3 pt-5 border-t border-[var(--card-border)]">{t('research.stagesLabel')}</p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t('research.stages').split('|').map((st, i) => (
                  <li key={st} className="flex gap-3 items-start p-4 rounded-2xl bg-[var(--background)] border border-[var(--card-border)] text-sm leading-relaxed text-[var(--foreground)]">
                    <span className="text-xs font-bold text-emerald-500 shrink-0 mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                    <span>{st}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 sm:gap-4 w-full max-w-xl mx-auto lg:max-w-none">
              {[1, 2].map((n) => (
                <figure key={n}>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[var(--card-border)] shadow-md bg-[var(--background)] group">
                    <img src={`/galeri/riset-${n}.jpg`} alt={t(`research.photo${n}`)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <figcaption className="mt-2 text-[11px] font-semibold text-center text-[var(--muted)]">{t(`research.photo${n}`)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
