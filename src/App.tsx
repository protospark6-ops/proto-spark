import { useEffect, useMemo, useState } from 'react'
import { ArrowDownUp, ArrowRight, Bookmark, Check, ChevronDown, Clock3, Cpu, Instagram, Menu, MessageCircle, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react'
import { projects as catalogProjects, type Project as CatalogProject } from './projectCatalog'

const departments = ['All projects', ...new Set(catalogProjects.map((project) => project.department))]
const pageSize = 24
const projectLogoUrl = new URL('proto-spark-logo.svg', document.baseURI).href
const instagramProfile = 'https://www.instagram.com/proto_spark_/'
const instagramMessages = 'https://ig.me/m/proto_spark_'
const whatsappOrders = 'https://wa.me/916374575512'

function App() {
  const [department, setDepartment] = useState('All projects')
  const [query, setQuery] = useState('')
  const [sortAscending, setSortAscending] = useState(true)
  const [visibleCount, setVisibleCount] = useState(pageSize)
  const [saved, setSaved] = useState<number[]>([])
  const [showSaved, setShowSaved] = useState(false)
  const [selectedProject, setSelectedProject] = useState<CatalogProject | null>(null)
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    setVisibleCount(pageSize)
  }, [department, query, showSaved])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        document.querySelector<HTMLInputElement>('#project-search')?.focus()
      }
      if (event.key === 'Escape') {
        setSelectedProject(null)
        setMobileMenu(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const filteredProjects = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return catalogProjects
      .filter((project) => department === 'All projects' || project.department === department)
      .filter((project) => !showSaved || saved.includes(project.id))
      .filter((project) => !searchTerm || `${project.title} ${project.department} ${project.tags.join(' ')} ${project.summary}`.toLowerCase().includes(searchTerm))
      .sort((first, second) => first.title.localeCompare(second.title) * (sortAscending ? 1 : -1))
  }, [department, query, saved, showSaved, sortAscending])

  const visibleProjects = filteredProjects.slice(0, visibleCount)

  const toggleSaved = (id: number) => setSaved((current) => current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id])

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Proto Spark home">
          <img className="brand-mark" src={projectLogoUrl} alt="" />
          <span>proto<span className="brand-spark">spark</span><i>.</i></span>
        </a>
        <nav className={`main-nav ${mobileMenu ? 'is-open' : ''}`} aria-label="Main navigation">
          <a className="nav-active" href="#projects" onClick={() => setMobileMenu(false)}>Explore projects</a>
          <a href="#how-it-works" onClick={() => setMobileMenu(false)}>How it works</a>
          <a href="#footer" onClick={() => setMobileMenu(false)}>For students</a>
        </nav>
        <div className="top-actions">
          <button className={`saved-link ${showSaved ? 'selected' : ''}`} onClick={() => { setShowSaved((value) => !value); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }} aria-label="Show saved projects">
            <Bookmark size={16} fill={showSaved ? 'currentColor' : 'none'} /><span>Saved</span>{saved.length > 0 && <b>{saved.length}</b>}
          </button>
          <a className="top-cta" href={instagramMessages} target="_blank" rel="noreferrer">Order by DM <Instagram size={15} /></a>
          <button className="menu-button" onClick={() => setMobileMenu((open) => !open)} aria-label={mobileMenu ? 'Close menu' : 'Open menu'}>{mobileMenu ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT BIG IDEA STARTS SMALL</div>
            <h1>Build something<br /><span>brilliant.</span> Make it real.</h1>
            <p>Final-year engineering project ideas with clear purpose, practical scope, and room for your own thinking.</p>
            <div className="hero-proof"><div className="proof-avatars"><span>EL</span><span>CS</span><span>ME</span><span>+</span></div><span><strong>{catalogProjects.length} project ideas</strong> across 7 departments</span></div>
          </div>
          <div className="hero-visual" aria-label="Engineering student assembling a prototype">
            <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85" alt="Engineering student assembling an electronics prototype" />
            <div className="image-label"><span className="label-pulse" /> BUILD LOG 001 <span>IDEAS · DESIGNS · IMPACT</span></div>
            <div className="hero-sticker"><Sparkles size={16} /><span>Made for<br /><strong>your final year</strong></span></div>
          </div>
          <div className="hero-index"><span>01</span><i /> IDEAS INTO IMPACT</div>
        </section>

        <section className="catalog" id="projects">
          <div className="catalog-heading">
            <div>
              <div className="section-kicker">THE PROJECT LIBRARY <span>↘</span></div>
              <h2>Find your <em>spark.</em></h2>
            </div>
            <p>700 final-year ideas.<br />Seven engineering departments.</p>
          </div>

          <div className="search-row">
            <label className="search-box"><Search size={19} /><input id="project-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search project ideas or topics..." /><kbd>⌘ K</kbd></label>
            <button className={`filter-toggle ${showSaved ? 'active' : ''}`} onClick={() => setShowSaved((value) => !value)}><SlidersHorizontal size={17} />{showSaved ? 'Saved only' : 'Saved projects'}<ChevronDown size={15} /></button>
          </div>

          <div className="department-strip" id="departments">
            <div className="department-scroll" role="tablist" aria-label="Filter by engineering department">{departments.map((item) => <button key={item} role="tab" aria-selected={department === item} className={department === item ? 'dept-active' : ''} onClick={() => setDepartment(item)}>{item}</button>)}</div>
            <button className="sort-button" onClick={() => setSortAscending((current) => !current)}><ArrowDownUp size={15} /> Title: {sortAscending ? 'A–Z' : 'Z–A'}</button>
          </div>

          <div className="results-line"><span>{showSaved ? 'YOUR SAVED PROJECTS' : 'PROJECT IDEAS FOR YOUR FINAL YEAR'}</span><span>{filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}</span></div>

          {visibleProjects.length > 0 ? <div className="project-grid">
            {visibleProjects.map((project, index) => <article className="project-card" key={project.id} style={{ animationDelay: `${index * 35}ms` }}>
              <button className={`card-save ${saved.includes(project.id) ? 'is-saved' : ''}`} onClick={() => toggleSaved(project.id)} aria-label={saved.includes(project.id) ? 'Remove from saved projects' : 'Save project'}><Bookmark size={17} fill={saved.includes(project.id) ? 'currentColor' : 'none'} /></button>
              <button className="project-image" onClick={() => setSelectedProject(project)} aria-label={`View ${project.title}`}>
                <img src={project.image} alt={`${project.department} engineering project photo`} />
                <span className="image-dept"><Cpu size={12} /> {project.department}</span>
                <span className="image-arrow"><ArrowRight size={18} /></span>
              </button>
              <div className="card-content">
                <div className="card-meta"><span>{project.difficulty}</span><span><Clock3 size={12} />{project.duration}</span></div>
                <button className="project-title" onClick={() => setSelectedProject(project)}>{project.title}</button>
                <p className="card-summary">{project.summary}</p>
                <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </article>)}
          </div> : <div className="empty-state"><div className="empty-icon"><Search size={22} /></div><h3>No projects found just yet.</h3><p>Try a different search or pick another department.</p><button onClick={() => { setQuery(''); setDepartment('All projects'); setShowSaved(false) }}>Show all projects <ArrowRight size={15} /></button></div>}
          {visibleCount < filteredProjects.length && <div className="load-more-row"><button className="load-more" onClick={() => setVisibleCount((count) => count + pageSize)}>Show more projects <span>{Math.min(visibleCount, filteredProjects.length)} of {filteredProjects.length}</span><ArrowRight size={16} /></button></div>}
          <div className="catalog-bottom"><span>Showing {visibleProjects.length} of {filteredProjects.length} project ideas</span><a href="#departments">Browse departments <ArrowRight size={14} /></a></div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="how-intro"><div className="section-kicker">FROM IDEA TO DEMO DAY</div><h2>Good projects.<br /><em>Clear purpose.</em></h2><p>Explore a direction, understand the problem, and shape a build that reflects your skills.</p></div>
          <div className="steps">
            <div className="step"><span className="step-num">01</span><div><h3>Choose a department</h3><p>Start with the engineering area that interests you.</p></div><ArrowRight size={17} /></div>
            <div className="step"><span className="step-num">02</span><div><h3>Find a project purpose</h3><p>Each idea explains the need it is designed to address.</p></div><ArrowRight size={17} /></div>
            <div className="step"><span className="step-num">03</span><div><h3>Make the idea your own</h3><p>Adapt the scope and approach to your final-year goals.</p></div><Check size={18} /></div>
          </div>
        </section>
      </main>

      <footer id="footer"><a className="brand footer-brand" href="#top"><img className="brand-mark" src={projectLogoUrl} alt="" /><span>proto<span className="brand-spark">spark</span><i>.</i></span></a><div className="contact-links"><a href={instagramProfile} target="_blank" rel="noreferrer"><Instagram size={15} /> Follow @proto_spark_</a><a href={instagramMessages} target="_blank" rel="noreferrer"><MessageCircle size={15} /> Order by Instagram DM</a><a href={whatsappOrders} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp 6374575512</a></div><span className="footer-note">MADE FOR STUDENT BUILDERS · 2026</span></footer>

      {selectedProject && <div className="modal-backdrop" onClick={() => setSelectedProject(null)} role="presentation">
        <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}>
          <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={20} /></button>
          <div className="modal-image"><img src={selectedProject.image} alt={`${selectedProject.department} engineering project photo`} /><span>{selectedProject.department}</span></div>
          <div className="modal-content"><div className="section-kicker">PROJECT IDEA · PS-{String(selectedProject.id).padStart(3, '0')}</div><h2 id="modal-title">{selectedProject.title}</h2><div className="modal-facts"><span><small>PROJECT LEVEL</small><strong>{selectedProject.difficulty}</strong></span><span><small>PROJECT DURATION</small><strong>{selectedProject.duration}</strong></span></div><h3>Project purpose</h3><p>{selectedProject.summary}</p><h3>Project areas</h3><div className="tag-row">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button className={`modal-save ${saved.includes(selectedProject.id) ? 'saved' : ''}`} onClick={() => toggleSaved(selectedProject.id)}><Bookmark size={16} fill={saved.includes(selectedProject.id) ? 'currentColor' : 'none'} />{saved.includes(selectedProject.id) ? 'Saved to your shortlist' : 'Save this project'}</button></div>
        </section>
      </div>}
    </div>
  )
}

export default App