import { Link, NavLink, useLocation, useNavigationType, useSearchParams } from "react-router-dom"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"
import { surface } from "@/surface"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { PRODUCT_STORIES, type ProductId } from "@/lib/productStories"

import { CostCalculator } from "@/components/CostCalculator"

const offerings = Object.values(PRODUCT_STORIES)

// Document-tool policy/commitment routes belong to the LawyerLab surface; link to lawyerlab.ca from other surfaces.
function DocumentToolLink({ path, children }: { path: string; children: ReactNode }) {
  return surface.id === "lawyerlab" ? <Link to={path}>{children}</Link> : <a href={`https://lawyerlab.ca${path}`}>{children}</a>
}

// Company home and #products live at / on the lawyerlab surface and at lawyerxlabs.com from other surfaces.
function CompanyHomeLink({ hash = "", className, ariaLabel, children }: { hash?: string; className?: string; ariaLabel?: string; children: ReactNode }) {
  return surface.id === "lawyerlab"
    ? <Link className={className} to={`/${hash}`} aria-label={ariaLabel}>{children}</Link>
    : <a className={className} href={`https://lawyerxlabs.com/${hash}`} aria-label={ariaLabel}>{children}</a>
}

const pageTitles: Record<string, string> = {
  "/": "Practical tools for law firms", "/linchpin": "LinchPin",
  "/legalx": "LegalX", "/aliaser": "Aliaser", "/lawlibrarymcp": "LawLibraryMCP",
  "/launchmcp": "LaunchMCP", "/lawyerlab": "LawyerLab", "/mcp": "MCP",
  "/our-approach": "Our approach", "/compare-costs": "Compare your costs",
  "/data-and-costs": "Our approach", "/setup": "Get setup help", "/about": "About",
}

const productPaths = new Set(["/linchpin", "/legalx", "/aliaser", "/lawlibrarymcp", "/launchmcp", "/lawyerlab", "/mcp"])

function CompanyShell({ children, home = false, titleOverride }: { children: ReactNode; home?: boolean; titleOverride?: string }) {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  const mainRef = useRef<HTMLElement>(null)
  const normalizedPath = pathname.replace(/\/+$/, "").toLowerCase() || "/"
  const productsSection = productPaths.has(normalizedPath) || (normalizedPath === "/" && hash === "#products")
  const title = `${titleOverride ?? pageTitles[normalizedPath] ?? "Products"} — LawyerLabs`
  useEffect(() => {
    document.title = title
    return () => { document.title = surface.name }
  }, [title])
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        const focusTarget = target.querySelector<HTMLElement>("h2, h1") ?? target
        focusTarget.tabIndex = -1
        focusTarget.focus({ preventScroll: true })
        return
      }
    }
    if (navigationType !== "PUSH") return
    const heading = mainRef.current?.querySelector("h1")
    if (heading) {
      heading.tabIndex = -1
      window.scrollTo(0, 0)
      heading.focus({ preventScroll: true })
    }
  }, [pathname, hash, navigationType])
  return <div className="app-shell company-site">
    <a className="company-skip-link" href="#main">Skip to main content</a>
    <header className="site-header">
      <CompanyHomeLink className="brand" ariaLabel="LawyerLabs home"><strong>LawyerLabs</strong></CompanyHomeLink>
      <nav className="site-nav" aria-label="Primary">
        <CompanyHomeLink hash="#products" className={productsSection ? "active" : undefined}>Products</CompanyHomeLink>
        <NavLink to="/our-approach/">Our approach</NavLink>
        <NavLink to="/compare-costs/">Compare costs</NavLink>
        <NavLink to="/about/">About</NavLink>
      </nav>
      <NavLink to="/setup/" className={({ isActive }) => `company-setup-link${isActive ? " active" : ""}`}>Get setup help</NavLink>
    </header>
    <main ref={mainRef} id="main" tabIndex={-1} className={`landing-main company-band-main${home ? " company-home-main" : ""}`}>{children}</main>
    <footer className="landing-footer company-footer">
      <div className="company-footer-brand">
        <CompanyHomeLink className="brand">LawyerLabs</CompanyHomeLink>
        <p>Practical tools. Supported setup. Your professional judgment.</p>
      </div>
      <div className="company-footer-groups">
        <nav className="company-footer-group" aria-label="Explore">
          <p className="company-footer-heading">Explore</p>
          <CompanyHomeLink hash="#products">Products</CompanyHomeLink>
          <Link to="/our-approach/">Our approach</Link>
          <Link to="/compare-costs/">Compare costs</Link>
          <Link to="/about/">About</Link>
          <Link to="/setup/">Get setup help</Link>
        </nav>
        <nav className="company-footer-group" aria-label="Information">
          <p className="company-footer-heading">Information</p>
          <DocumentToolLink path="/privacy/">Document tool privacy</DocumentToolLink>
          <DocumentToolLink path="/terms/">Document tool terms</DocumentToolLink>
          <DocumentToolLink path="/commitments/">Document tool commitments</DocumentToolLink>
        </nav>
      </div>
      <p className="company-policy-note">The linked privacy, terms and commitments pages cover the LawyerLab document tool. Applicable terms and data handling for each product are confirmed during setup.</p>
    </footer>
  </div>
}

const systemSteps = [
  {
    num: "01",
    title: "Build your library.",
    body: "Your precedents, clauses and case law, organized as a private firm library your AI tools can draw on.",
    primaryTo: "/lawlibrarymcp/",
    primaryLabel: "Explore LawLibrary",
    secondaryTo: "/legalx/",
    secondaryLabel: "See LegalX on case law",
    image: "/product-media/lawlibrarymcp/01-selected-precedents.png",
    imageAlt: "LawLibrary workflow overview showing selected firm templates, clauses and source contracts.",
  },
  {
    num: "02",
    title: "Protect client details.",
    body: "Aliaser swaps detected personal details for aliases so you can review a document before it goes to an AI.",
    primaryTo: "/aliaser/",
    primaryLabel: "Explore Aliaser",
    image: "/product-media/aliaser/01-synthetic-input.png",
    imageAlt: "Aliaser workspace in the LawyerLab playground with a document loaded and ready to process.",
  },
  {
    num: "03",
    title: "Run your matters.",
    body: "LinchPin, Beta. Your deadlines and tasks in one place, drawing on your library.",
    primaryTo: "/linchpin/",
    primaryLabel: "Explore LinchPin",
    image: "/product-media/linchpin/01-workspace.png",
    imageAlt: "LinchPin workspace showing today’s deadlines and active matters.",
  },
] as const

function SystemProcess() {
  return <div className="system-process">
    <ol className="system-steps">
      {systemSteps.map(step => (
        <li key={step.num} className="system-step">
          <div className="system-step-copy">
            <span className="system-step-num" aria-hidden="true">Step {step.num}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            <div className="system-step-links">
              <Link className="showcase-product-link" to={step.primaryTo}>{step.primaryLabel} <ArrowUpRight size={16} aria-hidden="true" /></Link>
              {"secondaryTo" in step && <Link className="showcase-product-link system-step-secondary" to={step.secondaryTo}>{step.secondaryLabel} <ArrowUpRight size={16} aria-hidden="true" /></Link>}
            </div>
          </div>
          <Link className="system-step-media" to={step.primaryTo} aria-label={`${step.primaryLabel} screenshot`}>
            <img src={step.image} alt={step.imageAlt} width="1440" height="1000" />
          </Link>
        </li>
      ))}
    </ol>
    <p className="system-hosting-note">All three run on a server your firm controls. No per-user subscription fees for the software. You choose which AI tools connect to it.</p>
  </div>
}

function ProductDemonstration({ id, value, onValueChange }: { id: ProductId; value: string; onValueChange: (value: string) => void }) {
  const story = PRODUCT_STORIES[id]
  return <Tabs key={id} value={value} onValueChange={onValueChange} className="product-showcase">
    <TabsList aria-label={`${story.name} demonstration`} className="showcase-tabs showcase-views">
      {story.shots.map(shot => <TabsTrigger key={shot.file} value={shot.file} className="showcase-tab"><span className="showcase-tab-title">{shot.tab}</span></TabsTrigger>)}
    </TabsList>
    {story.shots.map(shot => <TabsContent key={shot.file} value={shot.file} className="showcase-panel"><figure className="showcase-figure"><a href={`/product-media/${id}/${shot.file}`} target="_blank" rel="noopener noreferrer" aria-label={`Open screenshot: ${shot.caption}`}><img src={`/product-media/${id}/${shot.file}`} alt={shot.caption} width="1440" height="1000" /></a><figcaption>{shot.caption} <span>Open image for the full view.</span></figcaption></figure></TabsContent>)}
  </Tabs>
}

function SetupLink({ product, children = "Talk about setup" }: { product?: string; children?: ReactNode }) {
  return <Button asChild><Link to={product ? `/setup/?product=${product}` : "/setup/"}>{children}</Link></Button>
}

function CostStatement() {
  return <p>Our model is to keep core functionality usable without a mandatory monthly LawyerLabs subscription. Hosting and AI usage can carry ongoing charges. Setup, maintenance, support and optional additions may cost extra.</p>
}

interface PageIntroProps {
  eyebrow: string
  title: string
  lede: ReactNode
  detail?: ReactNode
  actions?: ReactNode
  footnote?: ReactNode
  media?: ReactNode
  variant?: "flagship" | "standard"
}

function PageIntro({ eyebrow, title, lede, detail, actions, footnote, media, variant = "standard" }: PageIntroProps) {
  return <div className={`company-hero-band company-hero-band--${variant}`}>
    <section className={`company-hero landing-hero${media ? " company-hero--split" : ""}`}>
      <div className="company-hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <div className="lede">{lede}</div>
        {detail && <div className="company-hero-detail">{detail}</div>}
        {actions && <div className="landing-cta">{actions}</div>}
        {footnote}
      </div>
      {media && <div className="company-hero-media">{media}</div>}
    </section>
  </div>
}

const cabinetVisual = <img
  className="company-hero-art company-cabinet-art"
  src="/product-media/filing-cabinet.webp"
  alt="A deep-navy four-drawer filing cabinet with its top drawer open, revealing neatly organized cream and pale-blue folders, and a brass key in the lock."
  width="543"
  height="853"
/>

const keysVisual = <img
  className="company-hero-art company-hero-art--wide"
  src="/product-media/firm-keys.webp"
  alt="Three brushed-brass keys and two matte deep-navy leather key tags on a heavy brass ring."
  width="680"
  height="437"
/>

const productHeroVisuals: Record<ProductId, ReactNode> = {
  linchpin: <img
    className="company-hero-art company-hero-art--tall"
    src="/product-media/hero-linchpin.webp"
    alt="A standalone matte deep-navy steel linchpin with a brushed-brass keeper ring."
    width="369"
    height="680"
  />,
  lawlibrarymcp: <img
    className="company-hero-art"
    src="/product-media/hero-books.webp"
    alt="Three hardcover legal reference volumes bound in matte deep-navy cloth with brushed-brass spine bands."
    width="604"
    height="680"
  />,
  aliaser: <img
    className="company-hero-art company-hero-art--wide"
    src="/product-media/hero-mask.webp"
    alt="A minimalist matte deep-navy half-mask with a thin brushed-brass rim."
    width="680"
    height="439"
  />,
  legalx: <img
    className="company-hero-art"
    src="/product-media/hero-magnifier.webp"
    alt="A classic magnifying glass with a brushed-brass rim and matte deep-navy handle."
    width="620"
    height="680"
  />,
}

const modelComparison = [
  {
    dimension: "Who owns the asset",
    renting: "Your templates and workflows sit inside a vendor’s platform.",
    owning: "Your precedents, files and open-source tools live on your server.",
  },
  {
    dimension: "As you add lawyers",
    renting: "Per-user software and AI seat fees compound every month.",
    owning: "No per-seat software fees—adding a lawyer doesn’t multiply your licence bill.",
  },
  {
    dimension: "AI choice",
    renting: "Tied to the vendor’s bundled AI and markup.",
    owning: "Connect whichever AI tools you approve; swap models anytime.",
  },
  {
    dimension: "If you stop paying",
    renting: "Access ends or migration becomes slow and expensive.",
    owning: "Your server, files and core open-source software keep running.",
  },
  {
    dimension: "What you actually pay",
    renting: "Recurring per-seat subscriptions forever.",
    owning: "One-time setup, direct server hosting, at-cost AI usage and optional support.",
  },
] as const

function ModelComparison() {
  return <div className="company-compare-wrap">
    <table className="company-compare" aria-label="Renting per-seat legal SaaS versus owning your firm’s stack">
      <thead>
        <tr>
          <th scope="col">Dimension</th>
          <th scope="col">Renting per-seat legal SaaS + AI</th>
          <th scope="col" className="company-compare-own">Owning your firm’s stack</th>
        </tr>
      </thead>
      <tbody>
        {modelComparison.map(row => (
          <tr key={row.dimension}>
            <th scope="row">{row.dimension}</th>
            <td data-label="Renting per-seat legal SaaS + AI">{row.renting}</td>
            <td data-label="Owning your firm’s stack" className="company-compare-own">{row.owning}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
}

export function CompanyHome() {
  return <CompanyShell home><div className="company-home">
    <PageIntro
      variant="flagship"
      eyebrow="Practical tools for law firms"
      title="Stop renting your filing cabinet."
      lede={<p>Own your firm’s data, precedents and AI workflows—not another rising subscription.</p>}
      detail={<p>Choose where your files live, which AI reads them and what you pay.</p>}
      actions={<><Button asChild><a href="#products">Explore products</a></Button><Button asChild variant="secondary"><Link to="/setup/">Talk about setup</Link></Button></>}
      footnote={<><p className="company-hero-payoff">Spend more time on the judgment only you can give.</p><p className="company-audience">Built around the needs of firms with 3–10 lawyers.</p></>}
      media={cabinetVisual}
    />
    <section className="company-section company-thesis landing-section">
      <p className="eyebrow">Why ownership matters</p>
      <h2>Your firm’s value lives in its know-how. Don’t build it inside someone else’s platform.</h2>
      <p>Over years of practice, your firm builds an asset no competitor can copy: its precedents, clauses, past matters and way of working.</p>
      <p>Most legal software asks you to move that asset inside a rented platform. Every month you pay per seat to access your own work—and the longer you stay, the harder and costlier it becomes to leave.</p>
      <p>We build the opposite: open-source tools that run on a server your firm controls. Every precedent you organize and every workflow you refine stays on your balance sheet, not a vendor’s.</p>
      <ul className="company-list company-thesis-list">
        <li><strong>Own your firm’s know-how.</strong> Turn your precedents, clauses and templates into a private asset your team—and whichever AI tools you choose—can draw on.</li>
        <li><strong>Own your data.</strong> Keep client records in standard formats on infrastructure you control, with a clean exit whenever you choose.</li>
        <li><strong>Own your workflows.</strong> Adapt open-source software to how your practice actually works, instead of reshaping your firm around a vendor’s roadmap.</li>
      </ul>
    </section>
    <section id="products" className="company-section landing-section">
      <p className="eyebrow">What we’ve built</p>
      <h2>Three steps, one system.</h2>
      <SystemProcess />
    </section>
    <section className="company-section company-tint landing-section">
      <p className="eyebrow">Our view</p>
      <h2>AI is making generic legal work cheap. Your firm’s own work is what stays valuable.</h2>
      <p>Any firm can buy the same off-the-shelf AI subscription. What separates a 5-lawyer practice from a commodity service is the body of work it has already built—its own clauses, strategies, past files and judgment.</p>
      <p>If that knowledge lives inside a rented AI platform, you are paying per-seat rent forever to use your own work—and starting over if you ever leave.</p>
      <p className="company-view-lead"><strong>Own the foundation. Swap the tools whenever better ones arrive.</strong></p>
      <ul className="company-list company-thesis-list">
        <li>Your precedents and matter history survive any change of AI model or vendor.</li>
        <li>You pick the best tool for each job, not the one holding your files hostage.</li>
        <li>You decide when your firm upgrades—and what it pays.</li>
      </ul>
      <p className="company-section-link"><Link to="/our-approach/">Read our full approach →</Link></p>
    </section>
    <section className="company-section landing-section">
      <p className="eyebrow">Renting vs. owning</p>
      <h2>Compare the two models.</h2>
      <ModelComparison />
      <p className="company-compare-note">Server hosting, external AI usage, and optional setup or maintenance are paid transparently and never bundled as a condition of keeping your data.</p>
      <div className="company-compare-links">
        <Link to="/compare-costs/">Compare the costs for your firm →</Link>
        <Link to="/our-approach/#costs">See how ownership, security and support work →</Link>
      </div>
    </section>
    <section className="company-closing"><p className="eyebrow">Ready to begin</p><h2>Start with step one.</h2><SetupLink>Schedule a call</SetupLink></section>
  </div></CompanyShell>
}

function ProductStoryPage({ id }: { id: ProductId }) {
  const [demonstration, setDemonstration] = useState<string>(PRODUCT_STORIES[id].shots[0].file)
  const story = PRODUCT_STORIES[id]
  const primaryHref = story.primaryHref
  const externalOrHash = primaryHref.startsWith("#") || primaryHref.startsWith("https://")
  const primary = <Button asChild>{externalOrHash ? <a href={primaryHref} onClick={primaryHref.startsWith("#") ? () => setDemonstration(story.shots[0].file) : undefined}>{story.primaryLabel}</a> : <Link to={primaryHref}>{story.primaryLabel}</Link>}</Button>
  return <CompanyShell>
    <PageIntro
      eyebrow={`${story.task} · ${story.status}`}
      title={story.name}
      lede={<p className="product-promise">{story.headline}</p>}
      detail={<p>{story.deck}</p>}
      actions={<>{primary}{id !== "lawlibrarymcp" && <Button asChild variant="secondary"><Link to={`/setup/?product=${id}`}>{story.setupLabel}</Link></Button>}</>}
      media={productHeroVisuals[id]}
    />
    <section className="company-section landing-section"><h2>{story.problemTitle}</h2><p>{story.problem}</p></section>
    <section id="walkthrough" className="company-section landing-section">
      <p className="eyebrow">{id === "lawlibrarymcp" ? "How it works" : "A closer look"}</p>
      <h2>{id === "lawlibrarymcp" ? "How your firm’s library works." : "See the work, step by step."}</h2>
      <p className="product-evidence">{story.evidence}</p>
      <ProductDemonstration id={id} value={demonstration} onValueChange={setDemonstration} />
    </section>
    <section className="company-section company-tint landing-section"><h2>{id === "lawlibrarymcp" ? "Scope a useful first library." : "Start with one useful task."}</h2>
      <ol className="product-steps">{story.steps.map(step => <li key={step}>{step}</li>)}</ol><p><strong>{story.payoff}</strong></p>
    </section>
    <section className="company-section company-tint landing-section"><h2>{story.controlTitle}</h2>{story.controls.map(text => <p key={text}>{text}</p>)}{id === "aliaser" && <p><DocumentToolLink path="/commitments/">Read the document tool’s processing commitments →</DocumentToolLink></p>}{id === "linchpin" && <CostStatement />}</section>
    <section className="company-section landing-section"><h2>{id === "lawlibrarymcp" ? "Discuss the library your firm wants to use." : "Explore the tool. Talk through the setup."}</h2><p>Start with the work your firm wants to complete. Agree access, responsibilities and costs before bringing a tool into client work.</p><div className="landing-cta">{primary}{id !== "lawlibrarymcp" && <Button asChild variant="secondary"><Link to={`/setup/?product=${id}`}>{story.setupLabel}</Link></Button>}</div></section>
  </CompanyShell>
}

export function LinchPinPage() { return <ProductStoryPage id="linchpin" /> }
export function LegalXPage() { return <ProductStoryPage id="legalx" /> }
export function AliaserPage() { return <ProductStoryPage id="aliaser" /> }
export function LawLibraryPage() { return <ProductStoryPage id="lawlibrarymcp" /> }

export function CompareCosts() {
  return <CompanyShell>
    <PageIntro
      eyebrow="Compare your costs"
      title="What would ownership cost your firm?"
      lede={<p>Compare what your firm spends today on practice management, AI tools and email or CRM with the setup and running costs of a firm-controlled stack.</p>}
    />
    <section className="company-section landing-section">
      <h2>Build your firm’s estimate.</h2>
      <p>All amounts are in Canadian dollars, before tax. Start from our editable 5-lawyer example or enter your own bills and quotes. These are planning estimates, not LawyerLabs prices or a quote.</p>
      <p>Compare equivalent capabilities on both sides: keep any subscriptions you still need in the proposed budget, and include internal staff time in setup and maintenance. Your entries stay in this page’s memory and are never saved or sent to a server.</p>
      <CostCalculator showDiscussLink />
    </section>
    <section className="company-section company-tint landing-section">
      <h2>Check what the budget includes.</h2>
      <p>A lower total is useful only if the setup covers the work your firm actually needs. Review product availability, open-source licences, migration, training, backups and who handles updates or incidents before deciding.</p>
      <p>Actual AI usage, hosting needs and support fees can change over time. This estimate excludes tax, inflation, financing and unverified productivity claims.</p>
      <p className="company-section-link"><Link to="/our-approach/">Read our approach to ownership, security and support →</Link></p>
    </section>
  </CompanyShell>
}

interface ApproachSection {
  id: string
  eyebrow: string
  title: string
  body: string[]
  rows: readonly { question: string; saas: string; ours: string }[]
  tint?: boolean
  extra?: ReactNode
}

const approachSections: ApproachSection[] = [
  {
    id: "ownership",
    eyebrow: "Ownership",
    title: "What belongs to your firm?",
    body: [
      "Over years of practice, your firm’s real value accumulates in its precedents, clauses, matter history and way of working. Our approach keeps that asset on infrastructure you control—using open-source core tools and open formats so your firm can inspect, adapt and leave without vendor permission.",
    ],
    rows: [
      { question: "Where it runs", saas: "On the vendor’s hosted platform under recurring subscription terms.", ours: "On a cloud server or infrastructure your firm controls." },
      { question: "Your know-how & exports", saas: "Export depth and post-cancellation access depend on the vendor and plan.", ours: "Records and precedents stay in standard formats with export paths confirmed before setup." },
      { question: "Who can change it", saas: "Limited to the vendor’s roadmap and configuration toggles.", ours: "Open-source core components can be inspected and adapted by any qualified developer." },
      { question: "If you stop paying", saas: "Continued access depends on active subscription terms.", ours: "Core open-source tools keep running on your server; only third-party hosting, AI usage or optional paid services carry separate terms." },
    ],
  },
  {
    id: "security",
    eyebrow: "Security",
    title: "Who protects the information?",
    tint: true,
    body: [
      "Hosting location alone does not guarantee security. Real protection comes from user access controls, software updates, tested backups, incident recovery and clear boundaries around what reaches external AI services.",
    ],
    extra: <p className="approach-extra">For document redaction, Aliaser’s <DocumentToolLink path="/commitments/">document-processing commitments</DocumentToolLink> describe that specific workflow; terms for other products are confirmed separately during setup.</p>,
    rows: [
      { question: "Who manages security", saas: "The vendor secures its platform; your firm manages users and permissions.", ours: "Your firm chooses an operator—internal staff or your IT provider—with clear responsibility for updates and access." },
      { question: "What reaches an AI service", saas: "Follows the vendor’s bundled AI provider and data-handling terms.", ours: "Your firm chooses which AI providers connect, what information leaves the server and under which terms." },
      { question: "Backups & recovery", saas: "Governed by the vendor’s backup, retention and recovery commitments.", ours: "Backups, retention schedules and recovery tests are assigned explicitly to your chosen operator before go-live." },
    ],
  },
  {
    id: "costs",
    eyebrow: "Cost",
    title: "What will you actually pay?",
    body: [
      "Open source does not mean zero running costs. Our model separates the software licence from the actual cost of running it—so you pay directly for infrastructure, AI usage and the setup or support you choose, rather than paying per-seat rent forever.",
    ],
    extra: <p className="company-section-link"><Link to="/compare-costs/">Could your firm save? Compare your costs →</Link></p>,
    rows: [
      { question: "Software licences", saas: "Recurring per-user or tiered plan fees every month.", ours: "Open-source core software with no mandatory monthly LawyerLabs subscription; any optional paid modules are priced separately." },
      { question: "Hosting & AI usage", saas: "Bundled into vendor plans with usage caps or seat markups.", ours: "Paid directly at cost to your chosen server host and AI providers." },
      { question: "Setup & ongoing work", saas: "Migration, training, add-ons and priority support often cost extra.", ours: "Scoped upfront for installation, migration, training and your chosen maintenance provider." },
    ],
  },
  {
    id: "scalability",
    eyebrow: "Scalability",
    title: "What changes as your firm grows?",
    tint: true,
    body: [
      "Adding a lawyer or clerk does not have to multiply your core software bill—but growing files, matters and AI volume still requires planning server capacity, storage and administration.",
    ],
    rows: [
      { question: "Adding people", saas: "Each new lawyer, clerk or assistant typically adds another paid seat.", ours: "Core open-source tools carry no per-seat fee; only third-party tools priced per user scale by headcount." },
      { question: "More files or AI use", saas: "Governed by vendor plan tiers, storage quotas and AI credit limits.", ours: "Scale server capacity, backups and direct AI API budgets as actual usage grows." },
      { question: "Expanding the setup", saas: "Limited to the vendor’s upgrades, add-ons and marketplace.", ours: "Extend or integrate new workflows with your chosen technical provider." },
    ],
  },
  {
    id: "support",
    eyebrow: "Support",
    title: "You choose who keeps it running.",
    body: [
      "Self-hosting does not mean managing servers yourself. Most 3–10 lawyer firms already have an IT provider they trust—or want a clear support arrangement before going live. You stay free to choose who maintains your tools, without being locked into LawyerLabs for ongoing support.",
    ],
    rows: [
      { question: "Who supports it", saas: "The software vendor under its support plan, sometimes alongside your IT provider.", ours: "Your firm’s own IT provider or qualified staff. LawyerLabs support applies only where explicitly agreed." },
      { question: "Who maintains updates", saas: "The vendor operates and pushes platform updates on its own schedule.", ours: "Your chosen operator owns updates, backups, access and monitoring on a schedule agreed before launch." },
      { question: "When something breaks", saas: "Escalation and response times depend on your subscription tier.", ours: "Incident ownership, response expectations and fees are agreed directly with your chosen technical provider." },
    ],
  },
]

export function OurApproach() {
  return <CompanyShell>
    <PageIntro
      variant="flagship"
      media={keysVisual}
      eyebrow="Our approach"
      title="Understand what your firm controls—and what it takes to run."
      lede={<p>Your firm’s value rests on keeping ownership of its precedents, matter history and data. Compare traditional SaaS with our approach across ownership, security, cost, growth and support.</p>}
      actions={<><Button asChild><Link to="/compare-costs/">Compare your costs</Link></Button><Button asChild variant="secondary"><Link to="/setup/">Talk about setup</Link></Button></>}
    />
    <section className="company-section landing-section">
      <h2>How a firm-controlled setup works.</h2>
      <p>Your firm can run supported tools on infrastructure it controls and choose who maintains them. That server can be rented cloud infrastructure—it does not need to be a machine in your office. Because firm-controlled tools still bring real choices about hosting, security, backups and external AI providers, we walk through every responsibility and agree scope before work begins.</p>
    </section>
    {approachSections.map(section => (
      <section key={section.id} id={section.id} className={`company-section${section.tint ? " company-tint" : ""} landing-section`}>
        <div className="approach-grid">
          <div className="approach-copy">
            <p className="eyebrow">{section.eyebrow}</p>
            <h2>{section.title}</h2>
            {section.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {section.extra}
          </div>
          <div className="company-compare-wrap approach-table-wrap">
            <table className="company-compare approach-compare" aria-label={`${section.eyebrow}: Traditional SaaS versus Our approach`}>
              <thead>
                <tr>
                  <th scope="col">Question</th>
                  <th scope="col">Traditional SaaS</th>
                  <th scope="col" className="company-compare-own">Our approach</th>
                </tr>
              </thead>
              <tbody>
                {section.rows.map(row => (
                  <tr key={row.question}>
                    <th scope="row">{row.question}</th>
                    <td data-label="Traditional SaaS">{row.saas}</td>
                    <td data-label="Our approach" className="company-compare-own">{row.ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    ))}
    <section className="company-section landing-section">
      <p className="approach-scope-note"><strong>Scope and honesty note:</strong> Exact deployment options, open-source licences, export formats, optional paid modules and third-party hosting or AI terms vary by product and are confirmed in writing before setup. Self-hosting does not automatically guarantee lower costs or stronger security—clear ownership of backups, updates and support is agreed as part of every setup.</p>
    </section>
    <section className="company-section company-tint landing-section">
      <h2>Start with one useful tool.</h2>
      <p>Tell us about the work your firm wants to improve. We’ll walk through available products, deployment choices, responsibilities and realistic running costs before you commit.</p>
      <div className="landing-cta">
        <SetupLink>Talk about setup</SetupLink>
        <Button asChild variant="secondary"><Link to="/compare-costs/">Compare your costs</Link></Button>
      </div>
    </section>
  </CompanyShell>
}

export function DataAndCosts() { return <OurApproach /> }

export function SetupPage() {
  const [params] = useSearchParams()
  const product = offerings.find(item => item.slug === params.get("product"))
  return <CompanyShell>
    <PageIntro
      eyebrow="Supported setup"
      title="Start with one useful tool."
      lede={<p>You do not have to work out the setup alone. Tell us about the work your firm wants to improve and the tool you’re considering.</p>}
    />
    <section className="company-section landing-section"><h2>{product ? `Let’s talk about ${product.name}.` : "Choose the work to start with."}</h2><p>Supported setup is part of the LawyerLabs offer across LawLibraryMCP, LegalX, Aliaser and LinchPin. The conversation helps establish fit, current availability and what your firm would need.</p><ul className="company-list"><li>The task your lawyers want to complete more efficiently.</li><li>Your current tools, firm size and who will use the product.</li><li>Your hosting preferences and which AI services you are willing to use.</li><li>Who will handle access, backups, updates and support.</li></ul><p>You can describe the work without sending client files or confidential precedents.</p></section>
    <section className="company-section company-tint landing-section"><h2>Agree the scope before setup.</h2><p>We’ll work through the selected product, responsibilities, deliverables and costs before work begins. Availability, timing and ongoing support are agreed for the particular setup.</p><p>Setup support concerns the selected products. It does not promise custom development, a managed service or an ongoing support contract.</p><Link to="/our-approach/">Understand our approach to ownership, security and costs →</Link></section>
    <section id="schedule" className="company-section landing-section"><h2>Schedule a call</h2><div className="company-contact-placeholder"><p className="eyebrow">Online scheduling coming soon</p><p>Call booking will be available here shortly.</p><p>Please do not submit client information or confidential documents.</p></div></section>
  </CompanyShell>
}

export function AboutCompany() {
  return <CompanyShell>
    <PageIntro
      eyebrow="About LawyerLabs"
      title="About LawyerLabs"
      lede={<p>Practical tools and supported setup for law firms bringing AI into their work.</p>}
    />
    <section className="company-section landing-section"><h2>Built around the realities of a smaller firm.</h2><p>In a firm of 3–10 lawyers, the people doing legal work often also make the technology decisions. A useful tool needs to fit the work, the budget and the firm’s responsibilities for its information.</p><p>LawyerLabs helps firms explore tools for practice management, research and preparation, then work through what adopting one would involve.</p></section>
    <section className="company-section company-tint landing-section"><h2>Why we commit to open source.</h2><p>Open source is a structural choice, not a slogan. When client records and professional obligations are on the line, your firm should be able to inspect what runs on its server, hire any developer to extend it, and keep using its core tools without ongoing permission from a vendor.</p><p>Wherever a capable open-source application or standard format fits the work, we choose it first—combining our own open-core legal tools with proven open-source software rather than proprietary lock-in. Optional modules, hosting, AI usage and setup support stay clearly separated from your firm’s core ownership.</p><Link to="/our-approach/">Read our approach to ownership, security and costs →</Link></section>
    <section className="company-section landing-section"><h2>The lawyer’s judgment stays central.</h2><p>Tools can help organize work and bring useful information into view. The professional still checks the sources, reviews the output and decides what to use.</p><p>LawyerLabs provides products and product setup. Your firm remains responsible for its professional decisions.</p><div className="landing-cta"><Button asChild><CompanyHomeLink hash="#products">Explore products</CompanyHomeLink></Button><Button asChild variant="secondary"><Link to="/setup/">Talk about setup</Link></Button></div></section>
  </CompanyShell>
}

export function CompanyNotFound() {
  return <CompanyShell titleOverride="Page not found">
    <PageIntro
      eyebrow="Page not found"
      title="This page isn’t here."
      lede={<p>The link may have moved or been retired. Start from the LawyerLabs homepage or explore the current tools.</p>}
      actions={<><Button asChild><CompanyHomeLink hash="#products">Explore products</CompanyHomeLink></Button><Button asChild variant="secondary"><CompanyHomeLink>Go to homepage</CompanyHomeLink></Button></>}
    />
  </CompanyShell>
}

// Keep existing entry points distinct: the personal-library service is not the firm's precedent service.
export function LaunchMCPPage() {
  return <CompanyShell>
    <PageIntro eyebrow="Personal knowledge library" title="LaunchMCP" lede={<p>A personal knowledge library for you and your AI tools.</p>} />
    <section className="company-section landing-section"><p>LaunchMCP focuses on capturing and organizing personal knowledge separately from firm-wide collections.</p><p>For a firm’s templates, clauses and contracts, see <Link to="/lawlibrarymcp/">LawLibraryMCP</Link>.</p><CompanyHomeLink hash="#products">Explore the current products →</CompanyHomeLink></section>
  </CompanyShell>
}

export function LawyerLabPage() {
  return <CompanyShell>
    <PageIntro eyebrow="Document workspace" title="LawyerLab" lede={<p>Explore bounded document workflows and review their output.</p>} />
    <section className="company-section landing-section"><p>The workspace remains available at lawyerlab.ca. For document preparation, <Link to="/aliaser/">read about Aliaser</Link> and what to review before sharing a working copy.</p><p><a href="https://lawyerlab.ca/playground/">Open the playground</a></p></section>
  </CompanyShell>
}

export function McpLanding() {
  return <CompanyShell>
    <PageIntro eyebrow="Connections for AI tools" title="MCP tools" lede={<p>Start with the information you want your AI assistant to use.</p>} media={productHeroVisuals.legalx} />
    <section className="company-section landing-section"><p><CompanyHomeLink hash="#products">Products</CompanyHomeLink></p><h2>Research or your firm’s precedents?</h2><p><Link to="/legalx/">LegalX</Link> connects compatible assistants to legal research tools. <Link to="/lawlibrarymcp/">LawLibraryMCP</Link> helps prepare and organize your firm’s precedent library.</p><p>For personal knowledge libraries, see <Link to="/launchmcp/">LaunchMCP</Link>.</p></section>
  </CompanyShell>
}
