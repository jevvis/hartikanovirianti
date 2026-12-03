'use client'

import type { CSSProperties, ReactNode } from 'react'
import { Species } from './ResearchSection'
import { useLanguage } from '@/contexts/LanguageContext'
import { siteData } from '@/lib/data'

/**
 * Versi cetak / PDF (tombol "PDF" di header). Hanya tampil saat mencetak (@media print di globals.css);
 * di layar disembunyikan sehingga tampilan situs tidak berubah.
 * 10 halaman A4 lanskap dengan irama visual: halaman gelap, hijau penuh, foto penuh, pita miring, motif gelombang
 * dari situs, dan huruf Oswald raksasa. Isi dari kamus yang sama dengan situs.
 */
const INK = '#0a0a0a'
const PAPER = '#f0f0f0'
const EM = '#10b981'
const EMB = '#34d399'
const EMD = '#047857'
const EMX = '#022c22'
const G = '#059669'
const MUTED = '#5c5c5c'
const OSW = 'var(--font-oswald), Impact, sans-serif'

const WORK_IMG = ['/galeri/work-1-1.jpg', '/galeri/work-2-1.jpg', '/galeri/work-3-1.jpg', '/galeri/work-4-1.jpg', '/galeri/work-5-1.jpg']
const CERT_IMG = ['/galeri/cert-1.jpg', '/galeri/cert-2.jpg', '/galeri/cert-3.jpg', '/galeri/cert-4.jpg', '/galeri/cert-5.jpg', '/galeri/cert-6.jpg']
const EDU_IMG = ['/galeri/edu-1.jpg', '/galeri/edu-2.jpg']
const ORG_IMG = ['/galeri/org-2-1.jpg', '/galeri/org-1-1.jpg', '/galeri/org-2-2.jpg', '/galeri/org-3-2.jpg', '/galeri/org-1-2.jpg']

const TOTAL = 11
const PH = '209.6mm' // tinggi halaman

// motif gelombang dari situs
function Waves({ c, o }: { c: string; o: number }) {
  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="none" style={{ position: 'absolute', left: '-14mm', top: '-13mm', width: '297mm', height: PH, opacity: o }} fill="none" stroke={c} role="presentation">
      <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2.4" />
      <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2.4" />
      <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2.4" />
    </svg>
  )
}

function Page({ n, bg, color = INK, waves, footer = MUTED, bleed = false, children }: { n: number; bg: string; color?: string; waves?: { c: string; o: number }; footer?: string; bleed?: boolean; children: ReactNode }) {
  return (
    <section className={`pd-page${bleed ? ' pd-bleed' : ''}`} style={{ background: bg, color }}>
      <div className="pd-body">
        {waves ? <Waves c={waves.c} o={waves.o} /> : null}
        {children}
      </div>
      <footer className="pd-foot" style={{ color: footer, borderColor: footer, zIndex: 5 }}>
        <span>HARTIKA NOVIRIANTI</span>
        <span>{String(n).padStart(2, '0')} / {TOTAL}</span>
      </footer>
    </section>
  )
}

// area yang menembus margin halaman (untuk panel/foto penuh)
const Bleed = ({ x, w, children, style }: { x: string; w: string; children?: ReactNode; style?: CSSProperties }) => (
  <div style={{ position: 'absolute', left: x, top: '-13mm', width: w, height: PH, overflow: 'hidden', ...style }}>{children}</div>
)

// judul raksasa ala hero situs: SVG supaya gradien memudar tercetak bersih dan lebarnya pas
function Giant({ text, id, em, fade = 0.92, c1 = '#0cae7b' }: { text: string; id: string; em: number; fade?: number; c1?: string }) {
  const W = 1000
  const cap = em * 0.76
  const H = Math.round(cap + em * 0.1)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', overflow: 'visible' }} role="presentation">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="0.38" stopColor={c1} />
          <stop offset={fade} stopColor={c1} stopOpacity="0" />
        </linearGradient>
      </defs>
      <text x="0" y={cap + em * 0.04} textLength={W} lengthAdjust="spacingAndGlyphs" fill={`url(#${id})`} style={{ fontFamily: OSW, fontWeight: 700, fontSize: em }}>{text}</text>
    </svg>
  )
}

const Outline = ({ children, size, color = '#fff', style }: { children: ReactNode; size: string; color?: string; style?: CSSProperties }) => (
  <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: size, lineHeight: 1, color: 'transparent', WebkitTextStroke: `0.35mm ${color}`, ...style }}>{children}</span>
)

const Photo = ({ src, h, w, pos = 'center', fit = 'cover', style }: { src: string; h: string | number; w?: string | number; pos?: string; fit?: 'cover' | 'contain'; style?: CSSProperties }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" style={{ width: w ?? '100%', height: h, objectFit: fit, objectPosition: pos, display: 'block', ...style }} />
)

const Label = ({ children, c = G }: { children: ReactNode; c?: string }) => (
  <p style={{ fontSize: 7.5, letterSpacing: '0.26em', fontWeight: 700, color: c, textTransform: 'uppercase' }}>{children}</p>
)

export default function PrintDocument() {
  const { t } = useLanguage()
  const dash = (s: string) => s.replace(/\s—\s/g, ' – ')

  // kartu pengalaman. dark = di atas latar hijau tua; ph = tinggi foto
  const WorkCard = ({ i, dark, ph }: { i: number; dark: boolean; ph: string }) => (
    <div>
      <div style={{ position: 'relative', marginBottom: '6mm' }}>
        <div style={{ position: 'absolute', left: '3mm', top: '3mm', right: '-3mm', bottom: '-3mm', background: EM, borderRadius: '5mm', opacity: dark ? 0.9 : 1 }} />
        <Photo src={WORK_IMG[i - 1]} h={ph} pos="center 30%" style={{ position: 'relative', borderRadius: '5mm' }} />
        <span style={{ position: 'absolute', left: '4mm', top: '4mm', background: INK, color: '#fff', fontFamily: OSW, fontWeight: 600, fontSize: '13pt', padding: '1mm 4mm', borderRadius: 99 }}>{String(i).padStart(2, '0')}</span>
      </div>
      <p style={{ fontFamily: OSW, fontSize: '19pt', fontWeight: 600, color: dark ? EMB : G, lineHeight: 1 }}>{dash(t(`work.${i}.period`))}</p>
      <h3 style={{ fontSize: '13pt', fontWeight: 800, marginTop: 5, lineHeight: 1.15 }}>{t(`work.${i}.role`)}</h3>
      <p style={{ fontSize: '8.4pt', fontWeight: 700, color: dark ? '#a7f3d0' : MUTED, marginTop: 3, lineHeight: 1.35 }}>{t(`work.${i}.inst`)}{t(`work.${i}.loc`) ? ` · ${t(`work.${i}.loc`)}` : ''}</p>
      <p style={{ fontSize: '9pt', lineHeight: 1.52, marginTop: 6, textAlign: 'justify', color: dark ? '#ecfdf5' : '#222' }}>{t(`work.${i}.desc`)}</p>
    </div>
  )

  const WorkPage = ({ n, items, dark }: { n: number; items: number[]; dark: boolean }) => (
    <Page n={n} bg={dark ? `linear-gradient(160deg, ${EMD} 0%, ${EMX} 100%)` : PAPER} color={dark ? '#fff' : INK} waves={dark ? { c: '#6ee7b7', o: 0.14 } : { c: '#0a0a0a', o: 0.07 }} footer={dark ? '#6ee7b7' : MUTED}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Label c={dark ? EMB : G}>{t('work.label')}</Label>
          <h2 style={{ fontFamily: OSW, fontSize: '30pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('work.title')}</h2>
        </div>
        <p style={{ fontSize: '8.6pt', lineHeight: 1.5, maxWidth: '82mm', color: dark ? '#d1fae5' : '#444', marginBottom: 2 }}>{t('work.subtitle')}</p>
        <Outline size="46pt" color={dark ? EMB : EM}>{String(items[0]).padStart(2, '0')}–{String(items[items.length - 1]).padStart(2, '0')}</Outline>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${items.length}, 1fr)`, gap: '9mm', marginTop: '8mm' }}>
        {items.map((k) => <WorkCard key={k} i={k} dark={dark} ph={items.length === 3 ? '66mm' : '96mm'} />)}
      </div>
    </Page>
  )

  return (
    <div className="print-doc" aria-hidden="true">
      {/* 1. Sampul (gelap, cahaya hijau, pita) */}
      <Page n={1} bg={INK} color="#fff" waves={{ c: EM, o: 0.18 }} footer="#8a8a8a">
        <div style={{ position: 'absolute', left: '50%', bottom: '-30mm', width: '170mm', height: '170mm', transform: 'translateX(-50%)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,.62) 0%, rgba(16,185,129,.18) 48%, rgba(16,185,129,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <p style={{ position: 'absolute', top: 0, left: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: EMB }}>{t('hero.based1')} · {t('hero.based2')}</p>
          <p style={{ position: 'absolute', top: 0, right: 0, fontSize: 8, letterSpacing: '0.3em', fontWeight: 700, color: '#bdbdbd' }}>2026</p>
          <div style={{ position: 'absolute', top: '9mm', left: 0, right: 0 }}><Giant text="PORTFOLIO" id="gpf" em={222} c1={EMB} /></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', left: '50%', bottom: '3mm', transform: 'translateX(-50%)', height: '134mm', width: 'auto' }} />
          <div style={{ position: 'absolute', left: 0, bottom: '9mm', width: '84mm' }}>
            <p style={{ fontSize: '11pt', color: '#bdbdbd' }}>{t('hero.hey')}</p>
            <p style={{ fontFamily: OSW, fontSize: '29pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 2 }}>Hartika<br />Novirianti</p>
            <p style={{ fontSize: '9.8pt', lineHeight: 1.5, marginTop: 8, maxWidth: '78mm', color: '#e5e5e5' }}>{t('hero.tagline')}</p>
          </div>
          <div style={{ position: 'absolute', right: 0, bottom: '9mm', width: '74mm', textAlign: 'right' }}>
            <p style={{ fontFamily: OSW, fontSize: '20pt', fontWeight: 600, lineHeight: 1, textTransform: 'uppercase', color: EMB }}>{t('hero.role1')}</p>
            <p style={{ fontSize: '9.4pt', color: '#e5e5e5', marginTop: 5 }}>{t('hero.role2')}</p>
            <p style={{ fontSize: '8.8pt', color: '#a3a3a3', marginTop: 9, lineHeight: 1.6 }}>{t('hero.badge.major')}<br />{t('hero.badge.medal')}<br />{t('hero.badge.event')}</p>
          </div>
        </div>
      </Page>

      {/* 2. Tentang (panel hijau + kartu hitam) */}
      <Page n={2} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.05 }} footer="#3a3a3a">
        <Bleed x="-14mm" w="126mm" style={{ background: `linear-gradient(165deg, ${EM} 0%, ${EMD} 100%)` }}>
          <svg viewBox="0 0 400 700" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }} fill="none" stroke="#fff"><path d="M-20 120C120 60 180 220 420 150" strokeWidth="2" /><path d="M-20 300C120 240 180 400 420 330" strokeWidth="2" /><path d="M-20 480C120 420 180 580 420 510" strokeWidth="2" /></svg>
        </Bleed>
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '98mm 1fr', gap: '22mm', height: '100%' }}>
          <div style={{ color: '#fff' }}>
            <Label c={INK}>{t('about.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '31pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 4 }}>{t('about.title')}</h2>
            <p style={{ fontSize: '10pt', lineHeight: 1.64, marginTop: 14, textAlign: 'justify', color: '#f0fdf4' }}>{t('about.bio1')}</p>
            <p style={{ fontSize: '11.5pt', fontStyle: 'italic', lineHeight: 1.45, marginTop: 14, padding: '3mm 0 0', borderTop: '1px solid rgba(255,255,255,.55)', color: '#fff' }}>{t('about.quote')}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5mm' }}>
              {[['ipk', '3.82'], ['medal', '3.77'], ['org', '5'], ['toefl', 'STR']].map(([k, v]) => (
                <div key={k} style={{ background: INK, color: '#fff', borderRadius: '5mm', padding: '5mm 6mm' }}>
                  <p style={{ fontFamily: OSW, fontSize: '40pt', fontWeight: 700, lineHeight: 1, color: EMB }}>{v}</p>
                  <p style={{ fontSize: 7.6, letterSpacing: '0.14em', fontWeight: 800, marginTop: 6 }}>{t(`metric.${k}`)}</p>
                  <p style={{ fontSize: '8pt', color: '#a3a3a3', marginTop: 2, lineHeight: 1.35 }}>{t(`metric.${k}.sub`)}</p>
                </div>
              ))}
            </div>
            <div>
              <Label>{t('trait.card.label')}</Label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '7mm', rowGap: '4mm', marginTop: 6 }}>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '8mm 1fr', gap: '2mm' }}>
                    <span style={{ width: '8mm', height: '8mm', borderRadius: '50%', background: EM, color: INK, fontFamily: OSW, fontWeight: 700, fontSize: '11pt', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i}</span>
                    <div>
                      <p style={{ fontSize: '11pt', fontWeight: 800, lineHeight: 1.1 }}>{t(`trait.${i}.title`)}</p>
                      <p style={{ fontSize: '8.4pt', lineHeight: 1.45, color: '#333', marginTop: 2 }}>{t(`trait.${i}.desc`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: INK, color: '#fff', borderRadius: 99, padding: '3mm 6mm', display: 'flex', gap: '6mm', alignItems: 'center' }}>
              <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: EMB, width: '22mm' }}>{t('about.current.label')}</p>
              {[1, 2, 3].map((i) => <p key={i} style={{ fontSize: '8.4pt', lineHeight: 1.3, flex: 1 }}><b>{t(`about.current.${i}.title`)}</b></p>)}
            </div>
          </div>
        </div>
      </Page>

      {/* 3. Pendidikan: dua foto penuh */}
      <Page n={3} bg={INK} color="#fff" footer="#d4d4d4" bleed>
        {[1, 2].map((i) => (
          <Bleed key={i} x={i === 1 ? '-14mm' : '134.5mm'} w="148.5mm">
            <Photo src={EDU_IMG[i - 1]} h="100%" pos="center 22%" style={{ position: 'absolute', inset: 0 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.45) 0%, rgba(0,0,0,.12) 28%, rgba(0,0,0,.78) 56%, rgba(0,0,0,.94) 100%)' }} />
            <div style={{ position: 'absolute', left: '14mm', top: '30mm', right: '10mm' }}>
              <Outline size="62pt">{dash(t(`education.${i}.period`))}</Outline>
            </div>
            <div style={{ position: 'absolute', left: '14mm', right: '12mm', bottom: '17mm' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5mm' }}>
                <div style={{ width: '25mm', height: '25mm', borderRadius: '50%', background: EM, color: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 'none', transform: 'rotate(-8deg)' }}>
                  <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: '17pt', lineHeight: 1 }}>{t(`education.${i}.gpa`).split(' / ')[0]}</span>
                  <span style={{ fontSize: 5.6, letterSpacing: '0.12em', fontWeight: 800, marginTop: 2 }}>{t(i === 1 ? 'about.ipk' : 'about.toefl').toUpperCase()}</span>
                </div>
                <div>
                  <h3 style={{ fontFamily: OSW, fontSize: '22pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase' }}>{t(`education.${i}.institution`)}</h3>
                  <p style={{ fontSize: '11pt', fontWeight: 700, color: EMB, marginTop: 3 }}>{t(`education.${i}.program`)} · {t(`education.${i}.degree`)}</p>
                </div>
              </div>
              <p style={{ fontSize: '8.8pt', lineHeight: 1.52, marginTop: 8, color: '#f0f0f0', textAlign: 'justify' }}>{t(`education.${i}.desc`)}</p>
              <ul style={{ marginTop: 6, paddingLeft: 12, fontSize: '8.2pt', lineHeight: 1.42, listStyle: 'square', color: '#d4d4d4' }}>
                {[1, 2, 3, 4].filter((h) => t(`education.${i}.h${h}`)).map((h) => <li key={h} style={{ marginBottom: 1 }}>{t(`education.${i}.h${h}`)}</li>)}
              </ul>
            </div>
          </Bleed>
        ))}
        <div style={{ position: 'absolute', left: '50%', top: '4mm', transform: 'translateX(-50%) rotate(-2deg)', background: EM, color: INK, borderRadius: 99, padding: '2mm 9mm', fontFamily: OSW, fontWeight: 700, fontSize: '16pt', letterSpacing: '0.1em', textTransform: 'uppercase', zIndex: 3, whiteSpace: 'nowrap' }}>{t('education.title')}</div>
      </Page>

      {/* 4–5. Pengalaman magang */}
      <WorkPage n={4} items={[1, 2, 3]} dark={false} />
      <WorkPage n={5} items={[4, 5]} dark />

      {/* 6. Proyek penelitian */}
      <Page n={6} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.05 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 128mm', gap: '11mm', height: '100%' }}>
          <div>
            <Label>{t('research.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '30pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('research.title')}</h2>
            <span style={{ display: 'inline-block', marginTop: '6mm', background: INK, color: EMB, borderRadius: 99, padding: '1.8mm 6mm', fontFamily: OSW, fontWeight: 700, fontSize: '13pt', letterSpacing: '0.12em' }}>{t('research.name')}</span>
            <h3 style={{ fontSize: '13pt', fontWeight: 800, lineHeight: 1.32, marginTop: '5mm' }}><Species text={t('research.judul')} /></h3>
            <p style={{ fontSize: '9pt', fontWeight: 700, color: G, marginTop: '3mm' }}>{t('research.fieldLabel')}: {t('research.fields').split('|').join(' · ')}</p>
            <p style={{ fontSize: '9.2pt', lineHeight: 1.55, marginTop: '4mm', textAlign: 'justify', color: '#222' }}>{t('research.desc')}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3mm 5mm', marginTop: '6mm' }}>
              {t('research.stages').split('|').map((st, i) => (
                <div key={st} style={{ borderTop: `2px solid ${EM}`, paddingTop: '1.5mm' }}>
                  <p style={{ fontFamily: OSW, fontWeight: 700, fontSize: '15pt', color: G, lineHeight: 1 }}>{String(i + 1).padStart(2, '0')}</p>
                  <p style={{ fontSize: '8.6pt', fontWeight: 700, lineHeight: 1.4, marginTop: 3 }}>{st}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6mm', alignSelf: 'center' }}>
            {[1, 2].map((n) => (
              <div key={n} style={{ transform: `rotate(${n === 1 ? -1.2 : 1.2}deg)`, background: '#fff', padding: '2mm', boxShadow: '0 3mm 7mm rgba(0,0,0,.22)' }}>
                <Photo src={`/galeri/riset-${n}.jpg`} h="84mm" />
                <p style={{ fontSize: '8pt', fontWeight: 700, textAlign: 'center', marginTop: '2mm', color: INK }}>{t(`research.photo${n}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </Page>

      {/* 7. Kegiatan & pengabdian (gelap, mosaik foto) */}
      <Page n={7} bg={INK} color="#fff" waves={{ c: EM, o: 0.14 }} footer="#8a8a8a">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <Label c={EMB}>{t('trainings.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '28pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('trainings.title')}</h2>
          </div>
          <p style={{ fontSize: '8.6pt', lineHeight: 1.5, maxWidth: '90mm', color: '#cfcfcf', textAlign: 'right' }}>{t('trainings.campus')}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '5mm', marginTop: '6mm', height: '152mm' }}>
          {ORG_IMG.map((src, idx) => {
            const org = idx === 0 ? 2 : idx === 1 ? 1 : idx === 3 ? 3 : 0
            return (
              <div key={src} style={{ position: 'relative', borderRadius: '5mm', overflow: 'hidden', gridRow: idx === 0 ? '1 / span 2' : undefined, background: '#222' }}>
                <Photo src={src} h="100%" pos="center 35%" style={{ position: 'absolute', inset: 0 }} />
                {org ? <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,10,10,0) 38%, rgba(10,10,10,.92) 100%)' }} /> : null}
                <span style={{ position: 'absolute', top: '4mm', left: '4mm', background: EM, color: INK, fontFamily: OSW, fontWeight: 700, fontSize: '12pt', padding: '0.6mm 3.4mm', borderRadius: 99 }}>{String(idx + 1).padStart(2, '0')}</span>
                {org ? (
                  <div style={{ position: 'absolute', left: '5mm', right: '5mm', bottom: '4.5mm' }}>
                    <p style={{ fontSize: 6.4, letterSpacing: '0.16em', fontWeight: 800, color: EMB }}>{dash(t(`org.${org}.period`)).toUpperCase()}</p>
                    <h3 style={{ fontFamily: OSW, fontSize: idx === 0 ? '19pt' : '12.5pt', fontWeight: 700, lineHeight: 1.05, marginTop: 2, textTransform: 'uppercase' }}>{t(`org.${org}.inst`)}</h3>
                    <p style={{ fontSize: idx === 0 ? '9pt' : '7.8pt', lineHeight: 1.42, marginTop: 3, color: '#e5e5e5' }}>{t(`org.${org}.role`)} · {t(`org.${org}.loc`)}</p>
                  </div>
                ) : null}
              </div>
            )
          })}
        </div>
      </Page>

      {/* 8. Organisasi + prestasi */}
      <Page n={8} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.06 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 120mm', gap: '12mm', height: '100%' }}>
          <div>
            <Label>{t('trainings.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '28pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('trainings.title')}</h2>
            <div style={{ position: 'relative', marginTop: '6mm', paddingLeft: '11mm' }}>
              <div style={{ position: 'absolute', left: '2.2mm', top: '2mm', bottom: '4mm', width: '1mm', background: EM, borderRadius: 2 }} />
              {[1, 2, 3].map((i) => (
                <div key={i} style={{ position: 'relative', marginBottom: '5mm' }}>
                  <span style={{ position: 'absolute', left: '-11mm', top: '1.5mm', width: '5.4mm', height: '5.4mm', borderRadius: '50%', background: INK, border: `1.2mm solid ${EM}` }} />
                  <p style={{ fontFamily: OSW, fontSize: '21pt', fontWeight: 700, color: G, lineHeight: 1 }}>{dash(t(`org.${i}.period`))}</p>
                  <h3 style={{ fontSize: '12pt', fontWeight: 800, marginTop: 4 }}>{t(`org.${i}.role`)}</h3>
                  <p style={{ fontSize: '9.6pt', fontWeight: 700, color: MUTED, marginTop: 3 }}>{t(`org.${i}.inst`)}{t(`org.${i}.loc`) ? ` · ${t(`org.${i}.loc`)}` : ''}</p>
                  <p style={{ fontSize: '8.8pt', lineHeight: 1.5, marginTop: 4, textAlign: 'justify', color: '#222', maxWidth: '122mm' }}>{t(`org.${i}.desc`)}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative', borderRadius: '6mm', overflow: 'hidden', color: '#fff', background: INK }}>
            <Photo src={EDU_IMG[1]} h="100%" pos="center 22%" style={{ position: 'absolute', inset: 0, opacity: 0.8 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,10,10,.05) 0%, rgba(10,10,10,.9) 66%)' }} />
            <div style={{ position: 'absolute', right: '8mm', top: '8mm', width: '30mm', height: '30mm', borderRadius: '50%', background: EM, color: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: 'rotate(10deg)' }}>
              <span style={{ fontFamily: OSW, fontWeight: 700, fontSize: '24pt', lineHeight: 1 }}>3.80</span>
              <span style={{ fontSize: 6, letterSpacing: '0.12em', fontWeight: 800, marginTop: 2 }}>{t('achv.1.seal')}</span>
            </div>
            <div style={{ position: 'absolute', left: '9mm', right: '9mm', bottom: '10mm' }}>
              <Label c={EMB}>{t('achv.label')}</Label>
              <p style={{ fontFamily: OSW, fontSize: '40pt', fontWeight: 700, lineHeight: 0.98, marginTop: 6, textTransform: 'uppercase' }}>{t('achv.1.badge')}</p>
              <p style={{ fontSize: '11pt', fontWeight: 700, lineHeight: 1.3, marginTop: 8 }}>{t('achv.1.title')}</p>
              <p style={{ fontSize: '8.8pt', color: '#d4d4d4', marginTop: 5 }}>{t('achv.1.inst')} · {dash(t('achv.1.period'))}</p>
            </div>
          </div>
        </div>
      </Page>

      {/* 9. Sertifikasi (hijau tua, bingkai putih miring) */}
      <Page n={9} bg={`linear-gradient(160deg, ${EMD} 0%, ${EMX} 100%)`} color="#fff" waves={{ c: '#6ee7b7', o: 0.14 }} footer="#6ee7b7">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <Label c={EMB}>{t('awards.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '27pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('awards.title')}</h2>
          </div>
          <p style={{ fontSize: '8.6pt', color: '#d1fae5', maxWidth: '86mm', lineHeight: 1.5, textAlign: 'right' }}>{t('awards.sub')}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: '10mm', rowGap: '5mm', marginTop: '6mm' }}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i}>
              <div style={{ background: '#fff', padding: '2mm', transform: `rotate(${[-1.4, 1, -0.8, 1.1, -1, 0.9][i - 1]}deg)`, boxShadow: '0 4mm 8mm rgba(0,0,0,.35)' }}>
                <Photo src={CERT_IMG[i - 1]} h="34mm" fit="contain" style={{ background: '#fff' }} />
              </div>
              <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: EMB, marginTop: 8 }}>{t(`award.${i}.cat`)}{t(`award.${i}.year`) ? ` · ${t(`award.${i}.year`)}` : ''}</p>
              <h3 style={{ fontFamily: OSW, fontSize: '12.5pt', fontWeight: 600, lineHeight: 1.1, marginTop: 4, textTransform: 'uppercase' }}>{t(`award.${i}.title`)}</h3>
              <p style={{ fontSize: '7.6pt', fontWeight: 700, color: '#a7f3d0', marginTop: 3 }}>{t(`award.${i}.issuer`)}</p>
              <p style={{ fontSize: '7.6pt', lineHeight: 1.5, color: '#ecfdf5', marginTop: 3 }}>{t(`award.${i}.desc`)}</p>
            </div>
          ))}
        </div>
      </Page>

      {/* 10. Kemampuan */}
      <Page n={10} bg={PAPER} waves={{ c: '#0a0a0a', o: 0.05 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '124mm 1fr', gap: '12mm', height: '100%' }}>
          <div style={{ background: INK, color: '#fff', borderRadius: '6mm', padding: '9mm 9mm 9mm', position: 'relative', alignSelf: 'start', paddingBottom: '9mm' }}>
            <Label c={EMB}>{t('skills.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '27pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('skills.title')}</h2>
            <p style={{ fontSize: '12pt', lineHeight: 1.55, marginTop: 11, color: '#f0f0f0', fontWeight: 600 }}>{t('skills.desc')}</p>
            {[1, 2].map((i) => (
              <div key={i} style={{ marginTop: '12mm' }}>
                <p style={{ fontSize: 8.4, letterSpacing: '0.18em', fontWeight: 800, color: EMB }}>{t(`skills.card${i}.tag`)}</p>
                <p style={{ fontSize: '11.6pt', lineHeight: 1.62, marginTop: 6, textAlign: 'justify', color: '#d4d4d4' }}>{t(`skills.card${i}.desc`)}</p>
              </div>
            ))}
          </div>
          <div>
            <Label>{t('personal.label')}</Label>
            <h2 style={{ fontFamily: OSW, fontSize: '27pt', fontWeight: 700, lineHeight: 1.02, textTransform: 'uppercase', marginTop: 3 }}>{t('personal.title')}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '9mm 7mm', marginTop: '9mm' }}>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} style={{ position: 'relative', paddingTop: '2mm' }}>
                  <Outline size="34pt" color={EM} style={{ position: 'absolute', right: 0, top: '-1mm', opacity: 0.9 }}>{String(i).padStart(2, '0')}</Outline>
                  <p style={{ fontSize: '12.5pt', fontWeight: 800, lineHeight: 1.2, maxWidth: '38mm', minHeight: '15mm' }}>{t(`personal.soft.${i}.t`)}</p>
                  <p style={{ fontSize: '9.4pt', lineHeight: 1.5, color: '#333', borderTop: `2px solid ${EM}`, paddingTop: 3, marginTop: 1 }}>{t(`personal.soft.${i}.d`)}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '9mm', background: EM, color: INK, borderRadius: 99, padding: '3.8mm 7mm', display: 'flex', alignItems: 'center', gap: '5mm' }}>
              <span style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, flex: 'none' }}>{t('personal.hard.label')}</span>
              <span style={{ fontFamily: OSW, fontWeight: 600, fontSize: '13pt', textTransform: 'uppercase', letterSpacing: '0.03em' }}>Ms. Office</span>
            </div>
          </div>
        </div>
      </Page>

      {/* 11. Kontak (penutup gelap) */}
      <Page n={11} bg={INK} color="#fff" waves={{ c: EM, o: 0.18 }} footer="#8a8a8a">
        <div style={{ position: 'absolute', right: '-10mm', bottom: '-34mm', width: '150mm', height: '150mm', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,.6) 0%, rgba(16,185,129,.16) 50%, rgba(16,185,129,0) 70%)' }} />
        <div style={{ position: 'relative', height: '100%' }}>
          <Label c={EMB}>{t('contact.label')}</Label>
          <div style={{ width: '236mm', marginTop: 6 }}><Giant text={t('contact.title').toUpperCase()} id="gct" em={165} fade={1} c1={EMB} /></div>
          <p style={{ fontSize: '11.5pt', lineHeight: 1.5, marginTop: 10, maxWidth: '125mm', fontWeight: 700 }}>{t('contact.tagline')}</p>
          <p style={{ fontSize: '9.4pt', lineHeight: 1.55, marginTop: 6, maxWidth: '125mm', color: '#cfcfcf' }}>{t('contact.subtitle')}</p>
          <div style={{ marginTop: '9mm', width: '128mm', display: 'grid', gap: '3mm' }}>
            {[
              ['EMAIL', siteData.email],
              ['WHATSAPP', siteData.phone],
              [t('contact.location'), siteData.location],
            ].map(([k, v], idx) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: '28mm 1fr', alignItems: 'center', border: `1px solid ${EM}`, borderRadius: 99, padding: '2.6mm 6mm', background: idx === 0 ? EM : 'rgba(255,255,255,.04)', color: idx === 0 ? INK : '#fff' }}>
                <p style={{ fontSize: 7, letterSpacing: '0.2em', fontWeight: 800, color: idx === 0 ? INK : EMB }}>{k}</p>
                <p style={{ fontSize: '12pt', fontWeight: 700 }}>{v}</p>
              </div>
            ))}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="" style={{ position: 'absolute', right: '4mm', bottom: 0, height: '134mm', width: 'auto' }} />
        </div>
      </Page>
    </div>
  )
}
