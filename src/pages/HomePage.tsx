import { useEffect, useRef, useState } from 'react'
import ArchiveImage from '../components/ArchiveImage'
import { filters, projects, type Filter, type Frame, type Project } from '../data/projects'

const heroFrames = [
  { id: 'portrait', caption: 'Rasak Akorede wearing headphones', label: 'Portrait' },
  { id: '005', caption: 'Rasak Akorede demonstrating a VR headset', label: 'XR practice' },
  { id: 'afrometrics-field-notes', src: 'archive/afrometrics-field-notes.png', caption: 'AfroMetrics live demo with a globe centered on Africa', label: 'Music systems' },
]

const organisations: { name: string; id: string; src?: string }[] = [
  { name: 'CCA Lagos', id: 'cca' },
  { name: 'Goethe-Institut', id: '081' },
  { name: 'floats.', id: 'floats', src: 'archive/floats-logo.png' },
  { name: 'AR/VR Africa', id: '083' },
  { name: 'Spatial', id: 'spatial', src: 'archive/spatial-logo.png' },
  { name: 'Snapchat', id: 'snapchat', src: 'archive/snapchat-logo.svg' },
  { name: 'Nupe Studios', id: 'nupe-studios', src: 'archive/nupe-studios-logo.png' },
  { name: 'TEDx', id: 'tedx', src: 'archive/tedx-logo.png' },
  { name: 'XR Inclusion', id: 'circle-partner', src: 'archive/circle-partner-logo.png' },
  { name: 'Media Evolution', id: 'media-evolution', src: 'archive/media-evolution-logo.png' },
  { name: 'STPLN', id: 'stpln' },
  { name: 'Arduino', id: 'arduino', src: 'archive/arduino-logo.png' },
]
const nav = [['Work', '#work'], ['Research', '#research'], ['About', '#about'], ['Contact', '#contact']]
const email = 'korederasak89@gmail.com'
const kicker = 'font-mono text-sm font-medium uppercase tracking-[.11em] text-accent'

function Arrow({ direction = 'up', className = 'size-5' }: { direction?: 'up' | 'right' | 'down'; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" className={`shrink-0 ${direction === 'right' ? 'rotate-45' : direction === 'down' ? 'rotate-[135deg]' : ''} ${className}`}>
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  )
}

function HashtagMark({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.7">
      <path d="M10 3 6 21M18 3l-4 18M4 9l17-2M3 17l17-2" />
    </svg>
  )
}

function SocialLinks() {
  return (
    <div className="flex gap-2">
      <a href="https://www.instagram.com/rasakk.akorede" aria-label="Instagram" target="_blank" rel="noreferrer" className="grid size-11 place-items-center rounded-full border border-current transition-colors hover:bg-white hover:text-accent">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
      </a>
      <a href="https://www.linkedin.com/in/akorede-rasak/" aria-label="LinkedIn" target="_blank" rel="noreferrer" className="grid size-11 place-items-center rounded-full border border-current transition-colors hover:bg-white hover:text-accent">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M5.4 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.7 8.5h3.5V21H3.7zm5.8 0h3.4v1.7h.1a3.8 3.8 0 0 1 3.4-2c3.7 0 4.4 2.3 4.4 5.4V21h-3.6v-6.5c0-1.6-.03-3.1-2.1-3.1s-2.1 1.6-2.1 3V21H9.5z" /></svg>
      </a>
    </div>
  )
}

function Lightbox({ frame, onClose }: { frame: Frame; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const dismiss = () => {
    dialog.current?.close()
    onClose()
  }
  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])
  return (
    <dialog ref={dialog} onCancel={(event) => { event.preventDefault(); dismiss() }} aria-label="Full-size project image" className="m-auto max-h-[95dvh] max-w-[96vw] overflow-y-auto bg-ink p-3 text-white backdrop:bg-black/85 sm:p-5">
      <div className="mb-1 flex justify-end">
        <button autoFocus onClick={dismiss} className="min-h-11 cursor-pointer px-3 hover:bg-white/15">Close image ×</button>
      </div>
      <ArchiveImage frame={frame} priority className="mx-auto max-h-[70dvh] max-w-full object-contain" />
      <p className="mt-3 text-sm">{frame.caption}</p>
    </dialog>
  )
}

function Gallery({ project }: { project: Project }) {
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const total = project.gallery.length
  const frame = project.gallery[index]
  const move = (offset: number) => setIndex((index + offset + total) % total)
  return (
    <figure>
      <button type="button" onClick={() => setZoom(true)} aria-label="View full-size image" className={`group relative block w-full cursor-zoom-in bg-ink ${frame.id === 'afrometrics-field-notes' ? 'aspect-[1567/768]' : 'h-[clamp(15rem,48vw,34rem)]'}`}>
        <ArchiveImage key={frame.id} frame={frame} priority className="size-full object-contain" />
        <span className="absolute right-3 bottom-3 grid size-11 place-items-center bg-paper text-ink group-hover:bg-accent group-hover:text-white"><Arrow /></span>
      </button>
      <figcaption className="flex items-center justify-between gap-3 border-b border-rule py-2">
        <p aria-live="polite" className="text-sm text-muted">{index + 1}/{total} <span className="ml-1">{frame.caption}</span></p>
        <div className="flex shrink-0 gap-1">
          <button type="button" onClick={() => move(-1)} aria-label="Previous image" className="grid size-11 cursor-pointer place-items-center border border-rule hover:border-accent hover:text-accent"><Arrow direction="right" className="size-4 -scale-x-100" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next image" className="grid size-11 cursor-pointer place-items-center border border-rule hover:border-accent hover:text-accent"><Arrow direction="right" className="size-4" /></button>
        </div>
      </figcaption>
      <div aria-label="Choose a documentation image" role="group" className="mt-3 flex flex-wrap gap-2">
        {project.gallery.map((item, i) => <button type="button" key={item.id} onClick={() => setIndex(i)} aria-label={`Image ${i + 1}: ${item.caption}`} aria-pressed={i === index} className={`h-12 w-14 cursor-pointer overflow-hidden border-2 ${i === index ? 'border-accent' : 'border-transparent hover:border-ink'}`}><ArchiveImage frame={item} className="size-full object-cover" /></button>)}
      </div>
      {zoom && <Lightbox frame={frame} onClose={() => setZoom(false)} />}
    </figure>
  )
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const dismiss = () => {
    dialog.current?.close()
    onClose()
  }
  useEffect(() => {
    const element = dialog.current
    if (!element?.open) element?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [])
  useEffect(() => {
    if (dialog.current) dialog.current.scrollTop = 0
    heading.current?.focus({ preventScroll: true })
  }, [project.id])
  const related = projects.filter((candidate) => candidate !== project && candidate.tags.some((tag) => project.tags.includes(tag))).slice(0, 2)
  return (
    <dialog ref={dialog} aria-labelledby="case-title" onCancel={(event) => { event.preventDefault(); dismiss() }} className="m-auto max-h-[94dvh] w-[calc(100%-1.25rem)] max-w-5xl overflow-y-auto overscroll-contain bg-paper text-ink backdrop:bg-ink/70">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-rule bg-paper px-4 py-1.5 sm:px-9">
        <span className={kicker}>Project dossier / {String(projects.indexOf(project) + 1).padStart(2, '0')}</span>
        <button type="button" onClick={dismiss} className="min-h-11 shrink-0 cursor-pointer px-3 text-sm font-semibold hover:bg-ink/10">Close <span aria-hidden="true" className="ml-1">×</span></button>
      </div>
      <div className="p-4 pb-8 sm:p-9">
        <p className="font-mono text-sm text-accent">{[project.when, project.where].filter(Boolean).join(' / ')}</p>
        <h2 id="case-title" ref={heading} tabIndex={-1} className="mt-2 text-[clamp(2.4rem,7vw,5.5rem)] leading-[.95] font-bold tracking-[-.07em]">{project.name}</h2>
        <p className="mt-2 text-xl font-semibold">{project.subtitle}</p>
        <p className="my-5 max-w-3xl text-lg leading-relaxed text-muted">{project.intro}</p>
        <Gallery key={project.id} project={project} />
        <div className="mt-8 grid gap-7 md:grid-cols-[2fr_1fr]">
          <div className="grid gap-6">
            {project.notes.map((note) => {
              const [before, after] = note.emphasis ? note.text.split(note.emphasis) : [note.text]
              return (
                <section key={note.title}>
                  <h3 className="text-2xl font-bold tracking-tight">{note.title}</h3>
                  <p className="mt-1 max-w-[64ch] leading-relaxed text-muted">{before}{note.emphasis && <em>{note.emphasis}</em>}{after}</p>
                </section>
              )
            })}
          </div>
          <aside className="border-t border-rule pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
            <p className={kicker}>Disciplines</p>
            <p className="mt-2 text-sm">{project.tags.join(' / ')}</p>
            {project.stack && <><p className={`mt-5 ${kicker}`}>Methods &amp; tools</p><p className="mt-2 text-sm">{project.stack.join(' / ')}</p></>}
            {project.links && <div className="mt-4 grid justify-items-start">{project.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent underline underline-offset-4">{link.text}<Arrow className="size-4" /></a>)}</div>}
          </aside>
        </div>
        <div className="mt-8 border-t border-rule pt-5"><p className={kicker}>Related work</p><div className="mt-1 flex flex-wrap gap-x-6">{related.map((item) => <a key={item.id} href={`#project/${item.id}`} className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-accent">{item.name}<Arrow className="size-4" /></a>)}</div></div>
      </div>
    </dialog>
  )
}

const readProject = () => projects.find((project) => window.location.hash === `#project/${project.id}`) ?? null

export default function App() {
  const [filter, setFilter] = useState<Filter>('All work')
  const [heroIndex, setHeroIndex] = useState(0)
  const [activeProject, setActiveProject] = useState(readProject)
  const opener = useRef<HTMLAnchorElement>(null)
  const workTitle = useRef<HTMLHeadingElement>(null)
  const visibleProjects = projects.filter((project) => filter === 'All work' || project.tags.includes(filter))
  const hero = heroFrames[heroIndex]
  useEffect(() => {
    const sync = () => setActiveProject(readProject())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const closeProject = () => {
    if (readProject()) window.history.replaceState(null, '', '#work')
    setActiveProject(null)
    requestAnimationFrame(() => {
      const target = opener.current?.isConnected ? opener.current : workTitle.current
      target?.focus({ preventScroll: true })
    })
  }

  return (
    <div id="top" className="mx-auto max-w-[1600px] px-5 sm:px-9 lg:px-14 2xl:px-20">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:bg-paper focus:p-3">Skip to content</a>
      <header className="flex min-h-[76px] flex-wrap items-center justify-between gap-x-5 border-b border-rule py-2">
        <a href="#top" className="inline-flex min-h-11 items-center gap-2.5 text-lg font-bold tracking-[-.04em]">
          <HashtagMark className="size-7 text-accent" /> Rasak Akorede
        </a>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-4 sm:gap-x-8">
          {nav.map(([name, href]) => <a key={href} className={`inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:text-accent ${name === 'Contact' ? 'text-accent' : ''}`} href={href}>{name}{name === 'Contact' && <Arrow className="size-4" />}</a>)}
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section aria-labelledby="intro-title" className="grid items-center gap-8 py-10 sm:py-13 md:grid-cols-[minmax(0,1.24fr)_minmax(0,1fr)] lg:gap-12 lg:py-15">
          <div className="min-w-0">
            <p className={`${kicker} flex items-center gap-2.5`}><span className="size-2.5 shrink-0 bg-accent" /> Creative Technologist</p>
            <h1 id="intro-title" className="mt-5 font-display text-[clamp(2.65rem,9.5vw,6rem)] leading-[.95] font-extrabold tracking-[-.065em] md:text-[clamp(3.4rem,7.3vw,7.5rem)]">
              RASAK<br /><span className="text-accent">AKOREDE</span>
            </h1>
            <p className="mt-6 max-w-[37ch] text-[clamp(1.125rem,1.7vw,1.55rem)] leading-snug font-medium text-muted">I build software and immersive experiences that ask how technology can change the way we hear, share, and remember culture.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="#work" onClick={() => setFilter('All work')} className="inline-flex min-h-11 items-center gap-2.5 bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink">Explore selected work <Arrow direction="down" className="size-4" /></a>
              <a href="#about" className="inline-flex min-h-11 items-center gap-2 border-b border-current text-sm font-semibold hover:text-accent">About my practice <Arrow className="size-4" /></a>
            </div>
          </div>
          <figure className="min-w-0 border border-rule">
            <div className="relative aspect-[1.18] overflow-hidden bg-ink">
              <ArchiveImage key={hero.id} frame={hero} priority className={`motion-safe:animate-frame-in size-full ${hero.id === 'afrometrics-field-notes' ? 'object-contain' : 'object-cover'} ${heroIndex === 0 ? 'object-[50%_59%]' : 'object-center'}`} />
              <span aria-hidden="true" className="absolute top-3 left-3 size-6 border-t border-l border-white" />
              <span aria-hidden="true" className="absolute right-3 bottom-3 size-6 border-r border-b border-white" />
              <div className="absolute bottom-0 left-0 flex items-center gap-2 bg-accent px-3 py-2 font-mono text-sm text-white"><HashtagMark className="size-4" /> Field notes</div>
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-x-2 px-3 py-1">
              <span aria-live="polite" className="font-mono text-sm uppercase tracking-wide text-muted">0{heroIndex + 1} / {hero.label}</span>
              <div role="group" aria-label="Field notes images" className="flex gap-0.5">{heroFrames.map((item, i) => <button key={item.id} onClick={() => setHeroIndex(i)} aria-label={item.label} aria-pressed={i === heroIndex} className={`size-11 cursor-pointer border font-mono text-sm ${i === heroIndex ? 'border-accent bg-accent text-white' : 'border-transparent hover:border-rule'}`}>0{i + 1}</button>)}</div>
            </figcaption>
          </figure>
        </section>

        <section id="work" aria-labelledby="work-title" className="scroll-mt-5 border-t border-rule pt-7 pb-16 sm:pt-8 sm:pb-22">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
            <div>
              <p className={kicker}>01 / Project index</p>
              <h2 id="work-title" ref={workTitle} tabIndex={-1} className="mt-1.5 text-[clamp(2.45rem,5.1vw,4.65rem)] leading-none font-bold tracking-[-.075em]">Selected work</h2>
            </div>
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5 sm:gap-2">{filters.map((item) => <button key={item} type="button" aria-pressed={item === filter} onClick={() => setFilter(item)} className={`min-h-11 cursor-pointer rounded-full border px-3 text-sm font-semibold whitespace-nowrap transition-colors ${item === filter ? 'border-ink bg-ink text-white' : 'border-rule hover:border-ink hover:bg-ink/5'}`}>{item}</button>)}</div>
          </div>
          <p role="status" className="sr-only">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} shown</p>
          <div className="grid gap-x-5 gap-y-8 md:grid-cols-12">
            {visibleProjects.map((project, i) => {
              const featured = filter === 'All work' && i < 2
              const ordinal = String(projects.indexOf(project) + 1).padStart(2, '0')
              return (
                  <article key={project.id} className={`min-w-0 ${featured ? 'md:col-span-6' : 'md:col-span-6 xl:col-span-4'}`}>
                  <a href={`#project/${project.id}`} onClick={(event) => { opener.current = event.currentTarget }} aria-label={`View case study: ${project.name}`} className="group block">
                    <div className={`relative overflow-hidden bg-ink ${featured ? 'aspect-[1.55] md:aspect-auto md:h-[clamp(16rem,28vw,24rem)]' : 'aspect-[1.55]'}`}>
                      <ArchiveImage frame={project.gallery[0]} className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.045]" />
                      <span className="absolute top-3 left-3 bg-paper px-2.5 py-1 font-mono text-sm">/{ordinal}</span>
                    </div>
                    <div className="flex items-end justify-between gap-2 border-b border-rule py-3.5">
                      <div>
                        <p className="font-mono text-sm text-accent">{project.tags[0]} / {project.when}</p>
                        <h3 className={`${featured ? 'text-3xl sm:text-4xl' : 'text-2xl'} mt-1 leading-tight font-bold tracking-[-.05em] group-hover:text-accent`}>{project.name}</h3>
                        <p className="mt-1 text-base text-muted">{project.subtitle}</p>
                      </div>
                      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-rule transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white"><Arrow /></span>
                    </div>
                  </a>
                </article>
              )
            })}
          </div>
        </section>

        <section id="research" aria-labelledby="research-title" className="scroll-mt-5 border-t border-rule py-12 sm:py-16">
          <p className={kicker}>02 / Research &amp; collaborations</p>
          <h2 id="research-title" className="mt-2 text-[clamp(2.5rem,5vw,4.65rem)] leading-none font-bold tracking-[-.075em]">Where the work happens</h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.3fr]">
            <div className="bg-ink p-5 text-white sm:p-7">
              <p className="font-mono text-sm uppercase tracking-wider">Current role / 2025–Present</p>
              <h3 className="mt-4 text-3xl font-bold tracking-tight">Mavin Records</h3>
              <p className="mt-1 text-lg font-semibold">Digital Intelligence</p>
              <p className="mt-3 max-w-[46ch] leading-relaxed">I work across audience insights, music data and digital strategy, using technology to research how music reaches and connects with listeners.</p>
            </div>
            <div className="border border-rule p-5 sm:p-7">
              <p className={kicker}>Organisations I have worked with</p>
              <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-6">
                {organisations.map((org) => <li key={org.id} className="grid content-start gap-2 text-center"><div className="grid h-18 place-items-center bg-white p-2"><ArchiveImage frame={{ id: org.id, caption: org.name, ...(org.src ? { src: org.src } : {}) }} priority className="max-h-14 max-w-full object-contain" /></div><span className="text-sm font-semibold">{org.name}</span></li>)}
              </ul>
              <a href="#work" onClick={() => setFilter('Research')} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4">Explore research projects <Arrow className="size-4" /></a>
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="grid scroll-mt-5 items-center gap-7 border-t border-rule py-12 md:grid-cols-[1.35fr_1fr] sm:py-16 lg:gap-14">
          <div>
            <p className={kicker}>03 / About the practice</p>
            <h2 id="about-title" className="mt-2 text-[clamp(2.6rem,5.4vw,5.1rem)] leading-[.95] font-bold tracking-[-.075em]">I build technology.<br />I work with culture.</h2>
            <p className="mt-5 max-w-[55ch] text-lg leading-relaxed text-muted">I’m Rasak Akorede, a multidisciplinary cultural technologist based in Lagos. I build software, real-time data systems, and AI interfaces, and use those same tools to make installations and immersive stories.</p>
            <p className="mt-4 max-w-[55ch] text-lg leading-relaxed text-muted">Working with cultural and research organisations across Africa and Europe, I’ve explored how archives, music, and everyday sounds can become material for interactive experiences. I’m interested in what changes when people can participate in a story rather than just observe it.</p>
          </div>
          <figure><ArchiveImage frame={{ id: '080', caption: 'Black-and-white portrait of Rasak Akorede' }} className="aspect-[1.3] w-full object-cover object-[center_34%]" /><figcaption className="mt-2 font-mono text-sm text-muted">Rasak Akorede / Lagos, Nigeria</figcaption></figure>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="flex scroll-mt-5 flex-wrap items-end justify-between gap-6 bg-accent px-5 py-9 text-white sm:px-10 sm:py-13">
          <div>
            <p className="font-mono text-sm font-medium uppercase tracking-[.11em]">04 / Contact</p>
            <h2 id="contact-title" className="mt-2 text-[clamp(2.7rem,6.6vw,6rem)] leading-[.95] font-bold tracking-[-.075em]">Let’s make something.</h2>
          </div>
          <div className="grid min-w-0 justify-items-start gap-3">
            <a href={`mailto:${email}`} className="inline-flex min-h-11 max-w-full items-center gap-2 border-b border-current text-base font-semibold hover:border-transparent"><span className="break-all">{email}</span> <Arrow /></a>
            <SocialLinks />
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-x-4 py-4 text-sm text-muted">
        <p>© {new Date().getFullYear()} Rasak Akorede</p>
        <a href="#top" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-accent">Back to top <Arrow className="size-4" /></a>
      </footer>
      {activeProject && <CaseStudy project={activeProject} onClose={closeProject} />}
    </div>
  )
}
