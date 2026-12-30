import { useEffect, useRef, useState, type ComponentProps, type FormEvent, type MouseEvent } from 'react'
import { categories, projects, services, stages, type Project } from './content'

const studio = 'MCL Design and Build Studio'
const email = 'mcldesignandbuildstudio@gmail.com'
const phone = '+63 917 123 4567'
const tel = 'tel:+639171234567'
const address = 'Felix Huertas St., Sta. Cruz, Manila'
const nav = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Projects', '/projects'], ['Contact', '/contact']]
const shell = 'mx-auto w-full max-w-[1500px] px-6 sm:px-10 lg:px-16'
const space = 'py-16 sm:py-22 lg:py-28'
const titleStyle = 'font-display font-medium leading-[.94] tracking-[-.045em]'
const textStyle = 'text-[16px] leading-[1.75] text-muted sm:text-[17px]'
const buttonStyle = 'inline-flex min-h-12 items-center justify-center gap-4 px-5 py-3 text-sm font-bold uppercase tracking-[.08em] transition-colors sm:px-6'

function route() {
  return (window.location.pathname.replace(/\/+$/, '') || '/') + window.location.search
}

function go(to: string) {
  if (route() !== to) {
    window.history.pushState(null, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
}

function Link({ href, onClick, ...props }: ComponentProps<'a'> & { href: string }) {
  function follow(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    if (!event.defaultPrevented && href.startsWith('/') && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault()
      go(href)
    }
  }
  return <a href={href} onClick={follow} {...props} />
}

type IconName = 'arrow' | 'up' | 'phone' | 'email' | 'pin' | 'menu' | 'close' | 'architecture' | 'interior' | 'build' | 'construction' | 'coordination' | 'commercial'
const paths: Record<IconName, string> = {
  arrow: 'M3 12h17m-6-6 6 6-6 6',
  up: 'M12 20V4m-6 6 6-6 6 6',
  phone: 'M7 3H4c-1 0-1 1-1 2 0 9 7 16 16 16 1 0 2 0 2-1v-3l-5-2-2 2c-3-1-6-4-7-7l2-2-2-5Z',
  email: 'M3 5h18v14H3zM3 6l9 7 9-7',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M19 5 5 19',
  architecture: 'M2 11 12 4l10 7M4 10v10h16V10M9 20v-7h6v7',
  interior: 'M5 11V6h14v5m-16 0h4v5h10v-5h4v8H3zm2 8v2m14-2v2',
  build: 'M3 21V8l9-5v13l9-5v10H3Zm9-18 9 5v3M7 9v2m0 3v2m9 2v3',
  construction: 'M3 20 20 3v17H3Zm8-3 6-6v6h-6Zm4-9 2 2M9 14l2 2',
  coordination: 'M12 3 3 8l9 5 9-5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  commercial: 'M4 11v10h16V11M3 11l2-7h14l2 7H3Zm4 0v2m5-2v2m5-2v2m-7 8v-5h4v5',
}

function Icon({ name, className = 'h-4 w-4' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={className}><path d={paths[name]} /></svg>
}

function Lockup() {
  return <span className="inline-flex shrink-0 items-center gap-3 sm:gap-4">
    <span className="font-display text-[45px] font-semibold leading-none tracking-[-.07em] sm:text-[52px]">MCL</span>
    <span className="border-l border-teak pl-3 py-0.5 text-[12px] leading-[1.35] font-bold tracking-[.13em] sm:pl-4">DESIGN AND<br />BUILD STUDIO</span>
  </span>
}

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return <p className={`flex items-center gap-3 text-sm font-bold uppercase tracking-[.15em] ${light ? 'text-sand' : 'text-deep-teak'}`}>
    <span aria-hidden="true" className={`h-px w-6 shrink-0 ${light ? 'bg-terracotta' : 'bg-teak'}`} />{children}
  </p>
}

function Button({ to, children, style = 'solid', arrow = true }: { to: string; children: string; style?: 'solid' | 'outline' | 'light'; arrow?: boolean }) {
  const tones = {
    solid: 'bg-teak text-[#080502] hover:bg-[#bc8a62]',
    outline: 'border border-sand/60 text-ivory hover:bg-ivory hover:text-charcoal',
    light: 'bg-ivory text-charcoal hover:bg-sand',
  }
  return <Link href={to} className={`${buttonStyle} ${tones[style]}`}>{children}{arrow && <Icon name="arrow" />}</Link>
}

function TextLink({ to, children }: { to: string; children: string }) {
  return <Link href={to} className="group inline-flex min-h-11 w-fit items-center gap-3 border-b border-teak text-sm font-bold uppercase tracking-[.08em] text-deep-teak hover:text-charcoal">{children}<Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
}

function Photo({ src, srcSet, sizes, alt, className = '', eager = false }: { src: string; srcSet?: string; sizes?: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={`${alt}. Image unavailable.`} className={`grid place-items-center bg-sand p-6 text-center text-charcoal ${className}`}><span>Image unavailable</span></div>
    : <img src={src} srcSet={srcSet} sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding={eager ? 'auto' : 'async'} className={`object-cover ${className}`} onError={() => setFailed(true)} />
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const active = (href: string) => href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`)
  const headerPhone = path === '/' || path === '/about' ? '+63 927 168 2479' : phone
  return <header onKeyDown={event => { if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() } }}>
    <div className="bg-charcoal text-ivory">
      <div className={`${shell} flex items-center gap-5 text-sm sm:gap-7`}>
        <a href={`tel:${headerPhone.replace(/\s/g, '')}`} className="inline-flex min-h-11 items-center gap-2 hover:text-sand"><Icon name="phone" className="h-3.5 w-3.5 text-sand" />{headerPhone}</a>
        <a href={`mailto:${email}`} aria-label={`Email ${email}`} className="inline-flex min-h-11 items-center gap-2 hover:text-sand"><Icon name="email" className="h-4 w-4 text-sand" /><span className="sm:hidden">Email studio</span><span className="hidden sm:inline">{email}</span></a>
        <span className="ml-auto hidden items-center gap-2 text-sm tracking-[.09em] uppercase md:flex"><Icon name="pin" className="h-4 w-4 text-sand" />Manila, Philippines</span>
      </div>
    </div>
    <div className="relative z-10 border-b border-charcoal/12 bg-ivory">
      <div className={`${shell} flex min-h-[76px] items-center justify-between gap-6 lg:min-h-[84px]`}>
        <Link href="/" aria-label={`${studio} home`} onClick={() => setOpen(false)}><Lockup /></Link>
        <nav aria-label="Main navigation" className="ml-auto hidden items-center gap-5 lg:flex xl:gap-8">
          {nav.map(([label, href]) => <Link key={href} href={href} aria-current={active(href) ? 'page' : undefined} className={`inline-flex min-h-12 items-center border-b text-sm font-bold uppercase tracking-[.08em] hover:text-deep-teak ${active(href) ? 'border-teak text-deep-teak' : 'border-transparent'}`}>{label}</Link>)}
        </nav>
        <div className="hidden lg:block"><Button to="/contact">Start a project</Button></div>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(value => !value)} className="grid size-12 place-items-center border border-charcoal/25 lg:hidden"><Icon name={open ? 'close' : 'menu'} className="size-6" /></button>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open} className={`${shell} ${open ? 'grid' : 'hidden'} gap-1 border-t border-charcoal/15 py-4 lg:hidden`}>
        {nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active(href) ? 'page' : undefined} className={`flex min-h-12 items-center border-b border-charcoal/15 text-sm font-bold uppercase tracking-[.1em] ${active(href) ? 'text-deep-teak' : ''}`}>{label}</Link>)}
        <Link href="/contact" onClick={() => setOpen(false)} className={`${buttonStyle} mt-3 bg-teak text-[#080502]`}>Start a project <Icon name="arrow" /></Link>
      </nav>
    </div>
  </header>
}

function Footer() {
  return <footer className="bg-charcoal text-ivory">
    <div className={`${shell} grid gap-10 py-14 md:grid-cols-[1.25fr_.6fr_1fr] lg:py-18`}>
      <div>
        <Link href="/" aria-label={`${studio} home`}><Lockup /></Link>
        <p className="mt-5 max-w-[34ch] text-[16px] leading-relaxed text-sand">Thoughtful spaces. Disciplined execution. Built around the way people live, work and gather.</p>
      </div>
      <nav aria-label="Footer navigation">
        <p className="mb-2 text-sm font-bold uppercase tracking-[.14em] text-sand">Explore</p>
        <div className="grid grid-cols-2 md:grid-cols-1">
          {[...nav.slice(0, 4), ['Our Process', '/process'], nav[4]].map(([label, href]) => <Link key={href} href={href} className="flex min-h-11 w-fit items-center text-sm hover:underline">{label}</Link>)}
        </div>
      </nav>
      <div>
        <p className="mb-2 text-sm font-bold uppercase tracking-[.14em] text-sand">Contact</p>
        <a className="flex min-h-11 items-center text-sm hover:underline" href={tel}>{phone}</a>
        <a className="block w-fit max-w-full py-3 text-sm break-all hover:underline" href={`mailto:${email}`}>{email}</a>
        <p className="py-3 text-sm">{address}</p>
      </div>
    </div>
    <div className={`${shell} flex flex-wrap items-center justify-between gap-2 border-t border-sand/20 py-4`}>
      <p className="text-sm text-sand">© MCL DESIGN AND BUILD STUDIO. All Rights Reserved.</p>
      <a href="#top" onClick={event => { event.preventDefault(); document.getElementById('top')?.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }) }} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">Back to top <Icon name="up" /></a>
    </div>
  </footer>
}

function PageHead({ label, title, children }: { label: string; title: string; children?: string }) {
  return <section className="border-b border-teak/25 bg-sand/50 py-14 sm:py-20 lg:py-24">
    <div className={shell}>
      <Eyebrow>{label}</Eyebrow>
      <h1 className={`${titleStyle} mt-5 max-w-[17ch] text-[clamp(3.25rem,7.4vw,7.25rem)]`}>{title}</h1>
      {children && <p className={`${textStyle} mt-6 max-w-[55ch]`}>{children}</p>}
    </div>
  </section>
}

function Cta({ process = false }: { process?: boolean }) {
  return <section className="border-t border-teak/20 bg-sand">
    <div className={`${shell} flex flex-col gap-7 py-14 sm:py-18 lg:flex-row lg:items-end lg:justify-between`}>
      <div><Eyebrow>Start a conversation</Eyebrow><h2 className={`${titleStyle} mt-4 text-[clamp(2.8rem,6vw,5.5rem)]`}>{process ? "Let's begin with a conversation." : "Let's make space for what's next."}</h2>{process && <p className={`${textStyle} mt-4`}>Tell us about the place, purpose and priorities behind your project.</p>}</div>
      <div className="grid shrink-0 sm:block"><Button to="/contact">Start a project</Button></div>
    </div>
  </section>
}

function StudioIntro({ home = false }: { home?: boolean }) {
  return <section className={`${shell} ${space} grid items-center gap-10 md:grid-cols-[.9fr_1fr] lg:gap-[9%]`}>
    <figure className="relative">
      <Photo src="/images/solihiya.webp" alt="Illustrative material study of woven solihiya framed in warm teak" className={`w-full ${home ? 'aspect-[1.48] object-[center_45%]' : 'aspect-[1.18]'}`} />
      <figcaption className="mt-3 flex items-center justify-between gap-3 text-sm uppercase tracking-[.1em] text-muted"><span>Material study</span><span>01 / Solihiya & teak</span></figcaption>
    </figure>
    <div>
      <Eyebrow>{home ? 'About MCL' : 'The studio'}</Eyebrow>
      <h2 className={`${titleStyle} mt-4 text-[clamp(2.75rem,5vw,5.2rem)]`}>{home ? <>Design with purpose.<br />Build with intention.</> : 'A considered response to place and purpose.'}</h2>
      <p className={`${textStyle} mt-5`}>{home ? 'An architecture-led design and build studio in Manila, bringing architecture, interiors and construction together in one coordinated experience.' : 'MCL Design and Build Studio brings together planning, design development and project implementation in one coordinated experience.'}</p>
      {home ? <div className="mt-5"><TextLink to="/about">Get to know us</TextLink></div> : <p className={`${textStyle} mt-4`}>Good design is more than appearance. It aligns people, place, purpose, budget and buildability—translating aspirations into spaces that are purposeful, functional and thoughtfully delivered.</p>}
    </div>
  </section>
}

function ServicesGrid({ preview = false }: { preview?: boolean }) {
  return <div className="grid grid-cols-1 gap-px border border-teak/20 bg-teak/20 sm:grid-cols-2 lg:grid-cols-3">
    {services.map((service, i) => <article key={service.title} className="group flex min-w-0 flex-col bg-ivory p-6 transition-colors hover:bg-[#efe5d8] sm:p-8">
      <div className="mb-7 flex items-start justify-between text-deep-teak"><Icon name={service.icon} className="size-10 transition-transform group-hover:-translate-y-1" /><span className="text-sm font-semibold">0{i + 1}</span></div>
      <h3 className={`${titleStyle} text-[33px]`}>{service.title}</h3>
      <p className={`${textStyle} mt-3 mb-5`}>{service.description}</p>
      <div className="mt-auto"><TextLink to={preview ? '/services' : `/contact?service=${encodeURIComponent(service.title)}`}>{preview ? 'Explore services' : 'Inquire about this service'}</TextLink></div>
    </article>)}
  </div>
}

function ProjectCard({ project, index = 0, featured = false, cover }: { project: Project; index?: number; featured?: boolean; cover?: { src: string; alt: string } }) {
  return <article className="min-w-0">
    <Link href={`/projects/${project.slug}`} className="group block border-b border-teak/35 pb-4">
      <div className={`relative overflow-hidden bg-sand ${featured ? 'aspect-[1.38]' : index % 4 === 0 || index % 4 === 3 ? 'aspect-[1.42]' : 'aspect-[1.62]'}`}>
        <Photo src={cover?.src ?? project.image} alt={cover?.alt ?? project.alt} className="h-full w-full transition-transform duration-500 group-hover:scale-[1.035]" />
        <span className="absolute right-0 bottom-0 bg-ivory px-2.5 py-1.5 text-[12px] font-semibold text-charcoal">{project.photoCredit ?? 'Presentation reference'}</span>
      </div>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div className="min-w-0"><p className="mb-2 text-sm font-bold uppercase tracking-[.1em] text-deep-teak">{project.category}</p><h3 className={`${titleStyle} text-[clamp(1.9rem,3.25vw,3.25rem)]`}>{project.name}</h3></div>
        <span className="flex size-11 shrink-0 items-center justify-center border border-teak/55 transition-colors group-hover:bg-sand"><Icon name="arrow" /></span>
      </div>
      <span className="mt-3 inline-block text-sm font-bold uppercase tracking-[.08em] text-deep-teak">View project <span aria-hidden="true">→</span></span>
    </Link>
  </article>
}

function Timeline({ preview = false }: { preview?: boolean }) {
  return <ol className="grid gap-y-1 lg:grid-cols-6 lg:gap-x-5">
    {stages.map(([name, description], i) => <li key={name} className="relative ml-2 border-l border-teak/45 py-4 pl-7 lg:ml-0 lg:border-t lg:border-l-0 lg:pt-7 lg:pl-0">
      <span aria-hidden="true" className="absolute top-6 -left-[4px] size-[7px] rotate-45 bg-teak lg:-top-[4px] lg:left-0" />
      <p className="text-sm font-bold tracking-[.12em] text-deep-teak">0{i + 1}</p>
      <h3 className={`${titleStyle} mt-1 text-3xl`}>{name}</h3>
      {!preview && <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>}
    </li>)}
  </ol>
}

function Home() {
  return <>
    <section className="bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-[1920px] lg:min-h-[min(620px,56vw)] lg:grid-cols-[.94fr_1.06fr]">
        <div className="flex items-center px-6 py-13 sm:px-10 sm:py-17 lg:pl-[max(4rem,calc((100vw-1372px)/2))] lg:pr-8 xl:pr-12">
          <div className="motion-safe:animate-reveal">
            <Eyebrow light>Architecture · Interiors · Construction</Eyebrow>
            <h1 className={`${titleStyle} mt-6 text-[clamp(3.9rem,6.85vw,7.7rem)]`}>Spaces rooted<br /> <em className="font-medium text-[#ebd8c0]">in place.</em></h1>
            <p className="mt-6 max-w-[39ch] text-[16px] leading-[1.7] text-ivory sm:text-[18px]">Thoughtful design and quality construction for homes, workplaces and businesses that belong in the Filipino context.</p>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <Button to="/projects">Explore our work</Button>
              <Button to="/contact" style="outline" arrow={false}>Let's talk</Button>
            </div>
          </div>
        </div>
        <figure className="relative min-w-0 overflow-hidden">
          <Photo src="/images/home-courtyard.webp" alt="A tropical courtyard with arched doorways, a tiled roof, and string lights over a covered patio" className="aspect-[1.28] w-full object-center sm:aspect-[1.55] lg:absolute lg:inset-0 lg:h-full lg:w-full lg:aspect-auto" eager />
          <figcaption className="absolute right-0 bottom-0 max-w-full bg-charcoal px-4 py-2 text-[12px] font-semibold uppercase tracking-[.12em] text-ivory sm:px-5">Design inspiration / Tropical Filipino</figcaption>
        </figure>
      </div>
    </section>
    <StudioIntro home />
    <section className={`border-y border-teak/20 bg-sand/45 ${space}`}>
      <div className={shell}><Eyebrow>What we do</Eyebrow><h2 className={`${titleStyle} mt-4 mb-9 text-[clamp(2.9rem,5.8vw,5.7rem)]`}>Our services.</h2><ServicesGrid preview /></div>
    </section>
    <section className={`${shell} ${space}`}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div><Eyebrow>Selected projects</Eyebrow><h2 className={`${titleStyle} mt-4 text-[clamp(2.9rem,5.8vw,5.7rem)]`}>Spaces we shape.</h2></div><TextLink to="/projects">View all projects</TextLink>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">{[projects[0], projects[2]].map(project => <ProjectCard key={project.slug} project={project} featured />)}</div>
    </section>
    <section className={`border-t border-teak/20 ${space}`}>
      <div className={shell}><Eyebrow>How we work</Eyebrow><h2 className={`${titleStyle} mt-4 mb-8 max-w-[19ch] text-[clamp(2.9rem,5.8vw,5.7rem)]`}>A clear process, from brief to handover.</h2><Timeline preview /><div className="mt-5"><TextLink to="/process">Explore our process</TextLink></div></div>
    </section>
    <Cta />
  </>
}

function About() {
  return <>
    <PageHead label="About MCL" title="Design with purpose. Build with intention." />
    <StudioIntro />
    <section className={`border-y border-teak/25 bg-sand/45 ${space}`}>
      <div className={`${shell} grid gap-8 md:grid-cols-[1fr_.78fr] md:items-center lg:gap-16`}>
        <div><Eyebrow>Our principal</Eyebrow><h2 className={`${titleStyle} mt-4 max-w-[19ch] text-[clamp(2.7rem,5vw,5rem)]`}>Architect Maria Conchita Lagman Lim</h2><p className={`${textStyle} mt-4`}>Principal, MCL Design and Build Studio.</p></div>
        <figure className="grid min-h-60 place-items-center border border-teak/35 bg-ivory p-8 sm:min-h-72"><figcaption className="max-w-[24ch] text-center text-sm text-muted">Professional portrait and biography pending studio approval.</figcaption></figure>
      </div>
    </section>
    <section className={`${shell} ${space} grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16`}>
      <div><Eyebrow>Design philosophy</Eyebrow><h2 className={`${titleStyle} mt-4 text-[clamp(2.7rem,5vw,5rem)]`}>Designed with Purpose. Built with Integrity.</h2><p className={`${textStyle} mt-5`}>At MCL Design and Build Studio, we believe that meaningful architecture begins with understanding people, culture, and place. We embrace natural materials, honest textures, thoughtful proportions, and the harmony between indoor and outdoor spaces. Beyond aesthetics, we design with purpose, build with integrity, and create spaces that reflect the individuality of those who inhabit them. Every space should tell a story, serve a purpose, and stand the test of time.</p></div>
      <figure><Photo src="/images/tropical-interior-small.webp" alt="Material and indoor–outdoor design inspiration for a tropical Filipino home" className="aspect-[1.5] w-full" /><figcaption className="mt-3 text-sm text-muted">Illustrative design inspiration.</figcaption></figure>
    </section>
    <Cta />
  </>
}

function Services() {
  return <><PageHead label="What we do" title="Our services.">From the first plans to the final details, we bring design and construction together around the needs of each project.</PageHead><section aria-label="Service areas" className={`${shell} ${space}`}><ServicesGrid /></section><Cta /></>
}

const portfolioCovers: Record<string, string> = {
  'gallery-mira-nila': '/images/gallery-mira-nila-portfolio.webp',
  'cleo-by-the-blue-leaf': '/images/cleo-by-the-blue-leaf-portfolio.webp',
  'sedano-resthouse': '/images/sedano-resthouse-portfolio.webp',
  'mendoza-residences': '/images/mendoza-residences-portfolio.webp',
  'gajitos-mendoza-residences': '/images/gajitos-mendoza-residences-portfolio.webp',
  'filomena-residences': '/images/filomena-residences-portfolio.webp',
  'west-gallery-place': '/images/west-gallery-place-portfolio.webp',
  'akaba-pop-up-store': '/images/akaba-pop-up-store-portfolio.webp',
}

function Projects() {
  const [category, setCategory] = useState<(typeof categories)[number]>('All')
  const filtered = projects.filter(project => category === 'All' || project.category === category)
  return <>
    <PageHead label="Our work" title="Spaces we shape.">Explore selected work from the studio’s presentation, from private homes and interiors to spaces for gathering and retail.</PageHead>
    <section className={`${shell} py-10 lg:pb-24`}>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2 border-b border-teak/25 pb-6">
        {categories.map(option => <button key={option} type="button" aria-pressed={category === option} onClick={() => setCategory(option)} className={`min-h-11 border px-4 text-sm font-bold transition-colors ${category === option ? 'border-charcoal bg-charcoal text-ivory' : 'border-teak/45 hover:bg-sand'}`}>{option}</button>)}
      </div>
      <p className="my-5 text-sm text-muted" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'} · Project imagery pending publication approval.</p>
      {filtered.length ? <div className="grid items-start gap-x-8 gap-y-11 sm:grid-cols-2">{filtered.map((project, i) => {
        const src = portfolioCovers[project.slug]
        const alt = project.slug === 'gallery-mira-nila' ? 'Gallery Mira Nila entrance and glass canopy beside a mature tree' : project.alt
        return <ProjectCard key={project.slug} project={project} index={i} cover={src ? { src, alt } : undefined} />
      })}</div> : <div className="border border-teak/25 bg-sand/35 p-8"><p className="text-base">No {category.toLowerCase()} projects are listed yet.</p><button type="button" className="mt-2 min-h-11 text-sm font-bold text-deep-teak underline underline-offset-4" onClick={() => setCategory('All')}>Show all projects</button></div>}
    </section>
    <Cta />
  </>
}

function ProjectDetail({ project }: { project: Project }) {
  const cover = portfolioCovers[project.slug]
  const photoCredit = project.photoCredit ?? (cover ? 'Studio-supplied project photograph' : 'Studio presentation reference')
  const isCleoGallery = project.slug === 'cleo-by-the-blue-leaf'
  return <>
    <section className={`${shell} pt-6 pb-12 lg:pt-8 lg:pb-20`}>
      <TextLink to="/projects">All projects</TextLink>
      <div className="mt-7 grid gap-8 lg:grid-cols-[1.18fr_.82fr] lg:items-center lg:gap-14">
        <figure>
          <Photo src={cover ?? project.image} alt={project.alt} className="aspect-[1.42] w-full" eager />
          <figcaption className="mt-3 text-sm text-muted pt-[0px]">{photoCredit}{photoCredit === 'Studio-supplied project photograph' ? '' : ' · Publication approval pending.'}</figcaption>
        </figure>
        <div>
          <Eyebrow>{project.category}</Eyebrow>
          <h1 className={`${titleStyle} mt-4 text-[clamp(3.4rem,6.4vw,6.5rem)]`}>{project.name}</h1>
          {project.facts && <dl className="mt-6">
            {project.facts.map(([term, value]) => <div key={term} className="grid grid-cols-[.85fr_1.15fr] gap-3 border-t border-teak/25 py-3 text-sm"><dt className="font-bold uppercase tracking-[.06em] text-deep-teak">{term}</dt><dd>{value}</dd></div>)}
          </dl>}
          {project.description && <p className={`${textStyle} mt-5`}>{project.description}</p>}
          <div className="mt-5"><TextLink to={`/contact?project=${encodeURIComponent(project.name)}`}>Inquire about a similar project</TextLink></div>
        </div>
        {project.slug === 'velazco-residences' && (
          <div className="border-t border-teak/25 pt-7 lg:col-span-2">
            <Eyebrow>Project gallery</Eyebrow>
            <figure className="mt-5 w-full max-w-[714px]">
              <Photo src="/images/velazco-residences-front-elevation.webp" alt="Front elevation rendering of Velazco Residences with stacked balconies, vertical screening, and a covered carport" className="aspect-[714/584] w-full" />
              <figcaption className="mt-3 text-sm text-muted">Front elevation · Architectural rendering</figcaption>
            </figure>
          </div>
        )}
        {project.slug === 'saluta-residences' && (
          <div className="border-t border-teak/25 pt-7 lg:col-span-2">
            <Eyebrow>Project gallery</Eyebrow>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {[
                ['woven-facade', 'Closer view of the woven wall panels and black-framed windows at Saluta Residences'],
                ['roof-and-balcony', 'Angled view of the projecting roof and covered balcony at Saluta Residences'],
                ['front-elevation', 'Front view of Saluta Residences with its open ground-floor terrace and concrete steps'],
              ].map(([name, alt]) => <Photo key={name} src={`/images/saluta-residences-${name}.webp`} alt={alt} className="aspect-[4/3] w-full" />)}
            </div>
          </div>
        )}
      </div>
      {project.slug === 'fortpalm-spring' && (
        <div className="mt-10 border-t border-teak/25 pt-7 sm:mt-14">
          <Eyebrow>Project gallery</Eyebrow>
          <div className="mt-5 grid items-start gap-5 sm:grid-cols-[1fr_1fr_1.75fr]">
            {[
              ['shower', 'Bathroom at Fortpalm Spring with a black-framed glass shower enclosure', 'aspect-[355/472]'],
              ['vanity', 'Fortpalm Spring bathroom vanity with a vessel sink, rounded mirror, and floating shelves', 'aspect-[355/474]'],
              ['workspace', 'Workspace at Fortpalm Spring with built-in white cabinetry, open shelves, and a desk chair', 'aspect-[623/472]'],
            ].map(([name, alt, aspect]) => (
              <Photo key={name} src={`/images/fortpalm-spring-${name}.webp`} alt={alt} className={`${aspect} w-full`} />
            ))}
          </div>
        </div>
      )}
      {project.slug === 'gallery-mira-nila' && (
        <div className="mt-10 border-t border-teak/25 pt-7 sm:mt-14">
          <Eyebrow>Project gallery</Eyebrow>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {[
              ['event-hall', 'Event hall at Gallery Mira Nila with timber trusses, arched windows, and set dining tables'],
              ['courtyard', 'Gallery Mira Nila courtyard with a tiled roof and string lights over the terrace'],
            ].map(([name, alt]) => <Photo key={name} src={`/images/gallery-mira-nila-${name}.webp`} alt={alt} className="aspect-[1.44] w-full" />)}
          </div>
          <div className="mt-5 grid items-start gap-5 sm:grid-cols-[.88fr_1fr]">
            <Photo src="/images/gallery-mira-nila-lounge.webp" alt="Lounge at Gallery Mira Nila with curved seating and patterned floor tiles" className="aspect-[517/723] w-full" />
            <div className="grid gap-5">
              <Photo src="/images/gallery-mira-nila-arched-interior.webp" alt="Backlit arched doors and framed artwork in a Gallery Mira Nila interior" className="aspect-[778/521] w-full" />
              <Photo src="/images/gallery-mira-nila-vanity.webp" alt="Double vanity at Gallery Mira Nila with geometric teal tiles and round mirrors" className="aspect-[778/433] w-full" />
            </div>
          </div>
        </div>
      )}
      {project.slug === 'filomena-residences' && (
        <div className="mt-10 border-t border-teak/25 pt-7 sm:mt-14">
          <Eyebrow>Project gallery</Eyebrow>
          <div className="mt-5 grid items-start gap-5 sm:grid-cols-[.56fr_1fr]">
            <Photo src="/images/filomena-residences-rear-facade.webp" alt="Rear facade of Filomena Residences with timber accents and black-framed windows" className="aspect-[636/852] w-full" />
            <Photo src="/images/filomena-residences-covered-patio.webp" alt="Covered patio at Filomena Residences with a wood-paneled ceiling and glazed doors facing the garden" className="aspect-[898/676] w-full" />
          </div>
          <div className="mt-5 grid gap-5">
            <Photo src="/images/filomena-residences-dining-room.webp" alt="Dining room at Filomena Residences with a wood table, pendant lighting, and a staircase beside the kitchen" className="aspect-[1118/838] w-full" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['vanity-mirror', 'Wood vanity, vessel sink, and illuminated rectangular mirror'],
                ['round-mirror', 'Bathroom with a backlit round mirror and wood-tone flooring'],
                ['vanity-and-shower', 'Marble-patterned bathroom walls, floating wood shelves, and a glass shower'],
                ['glass-shower', 'View from the bathroom doorway toward the glass shower and horizontal window'],
              ].map(([name, alt]) => (
                <Photo key={name} src={`/images/filomena-residences-${name}.webp`} alt={`${alt} at Filomena Residences`} className="aspect-[3/4] w-full" />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
    {!!project.gallery?.length && (
      <section className="border-t border-teak/25 bg-sand/40 py-12 sm:py-16">
        <div className={shell}>
          <Eyebrow>Project gallery</Eyebrow>
          <div className={`mt-5 grid items-start gap-5 ${isCleoGallery ? 'sm:grid-cols-12' : 'sm:grid-cols-2'}`}>
            {project.gallery.map(image => {
              const galleryStyle = {
                feature: 'aspect-[4/3] sm:col-span-8',
                landscape: 'aspect-[4/3] sm:col-span-6',
                portrait: 'aspect-[3/4] sm:col-span-4',
              }[image.layout ?? 'portrait']
              return <Photo key={image.src} src={image.src} alt={image.alt} className={isCleoGallery ? `w-full ${galleryStyle}` : 'h-auto max-h-[34rem] w-auto max-w-full'} />
            })}
            {project.slug === 'west-gallery-place' && [
              ['bedroom-tv-and-vanity', 'Bedroom TV mounted on a fluted wall between a built-in wardrobe and a marble-patterned vanity'],
              ['bedroom-feature-wall', 'Bed with a cream upholstered headboard in front of a backlit stone-look panel, beside a built-in window desk'],
              ['bunk-room-desk-detail', 'Built-in desk with upper cabinets and blue accent lighting beside the bunk bed stairs'],
            ].map(([name, alt]) => (
              <Photo key={name} src={`/images/west-gallery-place-${name}.webp`} alt={alt} className="h-auto max-h-[34rem] w-auto max-w-full" />
            ))}
          </div>
        </div>
      </section>
    )}
    <Cta />
  </>
}

function Process() {
  return <><PageHead label="Our process" title="A clear process, from brief to handover." /><section aria-label="Six project stages" className={`${shell} ${space}`}><Timeline /></section><Cta process /></>
}

const inputStyle = 'block min-h-12 w-full min-w-0 border border-[#a38c78] bg-ivory px-3.5 py-2.5 text-[16px] text-charcoal placeholder:text-muted aria-invalid:border-[#943d2d]'
const fields = [
  { name: 'name', label: 'Full name', placeholder: 'Your full name', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email address', placeholder: 'you@example.com', autoComplete: 'email', required: true },
  { name: 'service', label: 'Project type', required: true },
  { name: 'location', label: 'Project location', placeholder: 'City or municipality', required: true },
  { name: 'budget', label: 'Estimated budget', placeholder: 'Budget range, if known', required: false },
  { name: 'message', label: 'Message', placeholder: 'Tell us about your plans, priorities and timing.', required: true },
] as const
type Field = (typeof fields)[number]['name']
type FormValues = Record<Field, string>

function InquiryForm({ query }: { query: string }) {
  const search = new URLSearchParams(query)
  const selected = search.get('service') ?? ''
  const reference = projects.find(project => project.name === search.get('project'))?.name
  const [values, setValues] = useState<FormValues>({ name: '', email: '', service: services.some(service => service.title === selected) ? selected : '', location: '', budget: '', message: reference ? `I’m interested in a project similar to ${reference}.` : '' })
  const [errors, setErrors] = useState<Partial<FormValues>>({})
  const [draft, setDraft] = useState('')
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLDivElement>(null)

  useEffect(() => { if (draft) result.current?.focus() }, [draft])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Partial<FormValues> = {}
    fields.forEach(field => { if (field.required && !values[field.name].trim()) next[field.name] = `${field.label} is required.` })
    const emailInput = form.current?.elements.namedItem('email') as HTMLInputElement | null
    if (emailInput?.validity.typeMismatch) next.email = 'Enter a valid email address.'
    setErrors(next)
    const first = fields.find(field => next[field.name])
    if (first) {
      (form.current?.elements.namedItem(first.name) as HTMLElement | null)?.focus()
      return
    }
    const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nProject type: ${values.service}\nLocation: ${values.location.trim()}\nEstimated budget: ${values.budget.trim() || 'Not specified'}\n\n${values.message.trim()}`
    setDraft(`mailto:${email}?subject=${encodeURIComponent(`Project inquiry: ${values.service}`)}&body=${encodeURIComponent(body)}`)
  }

  return <form ref={form} onSubmit={submit} noValidate className="border border-teak/25 bg-sand/45 p-5 sm:p-8">
    <Eyebrow>Project inquiry</Eyebrow>
    <p id="form-note" className="mt-3 text-sm leading-relaxed text-muted">This form prepares an email draft. It does not store your information or send it automatically. All fields are required unless marked optional.</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {fields.map(field => {
        const { name } = field
        const props = {
          id: `inquiry-${name}`, name, value: values[name], required: field.required,
          'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `error-${name}` : undefined,
          className: inputStyle,
          onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setValues(previous => ({ ...previous, [name]: event.target.value })); if (errors[name]) setErrors(previous => ({ ...previous, [name]: undefined })); if (draft) setDraft('') },
        }
        return <div key={name} className={name === 'message' ? 'sm:col-span-2' : ''}>
          <label htmlFor={props.id} className="mb-1.5 block text-sm font-semibold">{field.label}{!field.required && <span className="font-normal text-muted"> (optional)</span>}</label>
          {field.name === 'service' ? <select {...props}><option value="">Select a service</option>{[...services.map(service => service.title), 'Other'].map(option => <option key={option}>{option}</option>)}</select>
            : field.name === 'message' ? <textarea {...props} className={`${inputStyle} min-h-32 resize-y`} placeholder={field.placeholder} maxLength={1800} />
            : <input {...props} type={field.name === 'email' ? 'email' : 'text'} autoComplete={'autoComplete' in field ? field.autoComplete : undefined} placeholder={field.placeholder} maxLength={160} />}
          {!!errors[name] && <p id={`error-${name}`} className="mt-1 text-sm font-medium text-[#873626]">{errors[name]}</p>}
        </div>
      })}
    </div>
    <button type="submit" aria-describedby="form-note" className={`${buttonStyle} mt-6 w-full cursor-pointer bg-teak text-[#080502] hover:bg-[#bc8a62] sm:w-auto`}>Send inquiry <Icon name="arrow" /></button>
    {Object.values(errors).some(Boolean) && <p role="alert" className="mt-3 text-sm font-medium text-[#873626]">Please check the highlighted fields and try again.</p>}
    {draft && <div ref={result} tabIndex={-1} role="status" className="mt-5 border border-olive bg-ivory p-4">
      <p className="text-sm font-bold">Your inquiry draft is ready. It hasn’t been sent.</p>
      <p className="mt-1 text-sm text-muted">Open it in your email app, review the details, and send it from there. If your app doesn’t open, email the studio directly.</p>
      <a href={draft} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-deep-teak underline underline-offset-4">Open email draft <Icon name="arrow" /></a>
    </div>}
  </form>
}

function Contact({ query }: { query: string }) {
  return <>
    <PageHead label="Contact" title="Let's talk about what you have in mind." />
    <section className={`${shell} ${space} grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14 xl:gap-24`}>
      <div><Eyebrow>Start a conversation</Eyebrow><h2 className={`${titleStyle} mt-4 max-w-[13ch] text-[clamp(2.8rem,5vw,5.4rem)]`}>Let's make space for what's next.</h2><p className={`${textStyle} mt-5 max-w-[39ch]`}>Share your project type, location, goals and any early budget or timing considerations.</p>
        <address className="mt-7 grid gap-1 not-italic">
          <a href="tel:+639271682479" className="flex min-h-11 w-fit items-center gap-3 hover:underline"><Icon name="phone" className="size-5 shrink-0 text-deep-teak" />+63 927 168 2479</a>
          <a href={`mailto:${email}`} className="flex min-h-11 w-fit max-w-full items-center gap-3 hover:underline"><Icon name="email" className="size-5 shrink-0 text-deep-teak" /><span className="break-all">{email}</span></a>
          <p className="flex min-h-11 items-center gap-3"><Icon name="pin" className="size-5 shrink-0 text-deep-teak" />{address} 1003</p>
        </address>
      </div>
      <InquiryForm key={query} query={query} />
    </section>
  </>
}

export default function App() {
  const [location, setLocation] = useState(route)
  const main = useRef<HTMLElement>(null)
  const previous = useRef(location)
  const [path, query = ''] = location.split('?')
  const project = path.startsWith('/projects/') ? projects.find(item => `/projects/${item.slug}` === path) : undefined
  const page = project?.name ?? ({ '/': 'Spaces rooted in place', '/about': 'About', '/services': 'Services', '/projects': 'Projects', '/process': 'Our Process', '/contact': 'Contact' } as Record<string, string>)[path] ?? 'Page not found'

  useEffect(() => {
    const update = () => setLocation(route())
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])

  useEffect(() => {
    document.title = `${page} | ${studio}`
    if (previous.current !== location) {
      main.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
      previous.current = location
    }
  }, [location, page])

  return <div id="top" tabIndex={-1}>
    <a href="#content" className="sr-only z-50 bg-ivory p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
    <Header key={location} path={path} />
    <main id="content" tabIndex={-1} ref={main} className="focus:outline-none">
      {path === '/' ? <Home /> : path === '/about' ? <About /> : path === '/services' ? <Services /> : path === '/projects' ? <Projects /> : path === '/process' ? <Process /> : path === '/contact' ? <Contact query={query} /> : project ? <ProjectDetail key={project.slug} project={project} /> : <><PageHead label="Page not found" title="This page isn’t available." /><div className={`${shell} py-12`}><TextLink to="/">Return home</TextLink></div></>}
    </main>
    <Footer />
  </div>
}
