import { Link, NavLink, useLocation, useNavigationType, useSearchParams } from "react-router-dom"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"
import { surface } from "@/surface"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { PRODUCT_STORIES, type ProductId } from "@/lib/productStories"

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
  "/data-and-costs": "Your data & costs", "/setup": "Get setup help", "/about": "About",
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
        <NavLink to="/data-and-costs/">Your data &amp; costs</NavLink>
        <NavLink to="/about/">About</NavLink>
      </nav>
      <NavLink to="/setup/" className={({ isActive }) => `company-setup-link${isActive ? " active" : ""}`}>Get setup help</NavLink>
    </header>
    <main ref={mainRef} id="main" tabIndex={-1} className={`landing-main${home ? " company-home-main" : ""}`}>{children}</main>
    <footer className="landing-footer company-footer">
      <div className="company-footer-brand">
        <CompanyHomeLink className="brand">LawyerLabs</CompanyHomeLink>
        <p>Practical tools. Supported setup. Your professional judgment.</p>
      </div>
      <div className="company-footer-groups">
        <nav className="company-footer-group" aria-label="Explore">
          <p className="company-footer-heading">Explore</p>
          <CompanyHomeLink hash="#products">Products</CompanyHomeLink>
          <Link to="/data-and-costs/">Your data &amp; costs</Link>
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

function PageIntro({ eyebrow, title, media, children }: { eyebrow: string; title: string; media?: ReactNode; children: ReactNode }) {
  return <section className={`company-hero landing-hero${media ? " company-hero--split" : ""}`}>
    <div className="company-hero-copy"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><div className="lede">{children}</div></div>
    {media && <div className="company-hero-media">{media}</div>}
  </section>
}

const cabinetVisual = <img
  className="company-cabinet-art"
  src="/product-media/filing-cabinet.webp"
  alt="A deep-navy four-drawer filing cabinet with its top drawer open, revealing neatly organized cream and pale-blue folders, and a brass key in the lock."
  width="543"
  height="853"
/>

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
    <div className="company-hero-band">
      <section className="company-hero company-hero--split landing-hero">
        <div className="company-hero-copy">
          <p className="eyebrow">Practical tools for law firms</p>
          <h1>Stop renting your filing cabinet.</h1>
          <p className="lede">Own your firm’s data, precedents and AI workflows—not another rising subscription.</p>
          <p className="company-hero-detail">Choose where your files live, which AI reads them and what you pay.</p>
          <div className="landing-cta"><Button asChild><a href="#products">Explore products</a></Button><Button asChild variant="secondary"><Link to="/setup/">Talk about setup</Link></Button></div>
          <p className="company-hero-payoff">Spend more time on the judgment only you can give.</p>
          <p className="company-audience">Built around the needs of firms with 3–10 lawyers.</p>
        </div>
        <div className="company-hero-media">{cabinetVisual}</div>
      </section>
    </div>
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
      <p className="company-section-link"><Link to="/data-and-costs/">Explore your data and cost choices →</Link></p>
    </section>
    <section className="company-section landing-section">
      <p className="eyebrow">Renting vs. owning</p>
      <h2>Compare the two models.</h2>
      <ModelComparison />
      <p className="company-compare-note">Server hosting, external AI usage, and optional setup or maintenance are paid transparently and never bundled as a condition of keeping your data.</p>
      <p className="company-section-link"><Link to="/data-and-costs/#costs">See how the costs fit together →</Link></p>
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
    <PageIntro eyebrow={`${story.task} · ${story.status}`} title={story.name} media={id === "linchpin" ? cabinetVisual : undefined}>
      <p className="product-promise">{story.headline}</p><p>{story.deck}</p>
      <div className="landing-cta">{primary}{id !== "lawlibrarymcp" && <Button asChild variant="secondary"><Link to={`/setup/?product=${id}`}>{story.setupLabel}</Link></Button>}</div>
    </PageIntro>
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

export function DataAndCosts() {
  return <CompanyShell><PageIntro eyebrow="Understand the choices" title="Your data. Your choices. Your running costs."><p>Before adopting a tool, understand where the information goes, what the firm controls and what it takes to keep the tool running.</p></PageIntro>
    <section className="company-section landing-section"><h2>Where will your firm’s data live?</h2><p>Our approach favours open-source software where possible and tools a firm can run on a server it controls. That may be a rented server; it does not have to be a machine in your office.</p><p>Availability varies by product. A public demo or hosted connection does not establish that the same service is available on your server. Confirm the actual deployment and licence before setup.</p></section>
    <section className="company-section company-tint landing-section"><h2>What reaches an AI service?</h2><p>A firm-hosted tool may still send selected information to an external AI provider. Identify which provider receives a request, what it contains, and which terms apply. Hosting location alone does not answer those questions.</p><p>Review document permissions, user access, logs, backups and retention as part of your setup. Aliaser’s <DocumentToolLink path="/commitments/">document-processing commitments</DocumentToolLink> describe that workflow; they are not guarantees for every product.</p></section>
    <section className="company-section landing-section"><h2>What can you take when you leave?</h2><p>Evaluate any tool by what it costs to leave, not just what it does today. Our open-source-first approach favours open formats, clean exports and core software that keeps running without artificial exit barriers.</p><p>Before your firm commits, we walk through which documents, records and settings export cleanly, in which formats, and what licences or third-party dependencies apply. We do not promise identical portability across every tool.</p></section>
    <section id="costs" className="company-section company-tint landing-section"><h2>Separate the software from its running costs.</h2><CostStatement /><dl className="company-costs"><div><dt>Core software</dt><dd>Confirm what the chosen version and licence include without an ongoing LawyerLabs subscription.</dd></div><div><dt>Hosting and AI usage</dt><dd>Servers, storage and AI providers may charge ongoing or usage-based fees.</dd></div><div><dt>Setup and optional services</dt><dd>Agree the scope and cost of installation, maintenance, support or additions before proceeding.</dd></div></dl><p>Open source does not mean there are no running costs, and optional paid services do not need to become a condition of using the core tools.</p></section>
    <section className="company-section landing-section"><h2>Work through the choices for one tool.</h2><p>Start with the product you’re considering. We’ll discuss the setup, the information it handles and the responsibilities your firm would retain.</p><SetupLink>Ask about your setup</SetupLink></section>
  </CompanyShell>
}

export function SetupPage() {
  const [params] = useSearchParams()
  const product = offerings.find(item => item.slug === params.get("product"))
  return <CompanyShell><PageIntro eyebrow="Supported setup" title="Start with one useful tool."><p>You do not have to work out the setup alone. Tell us about the work your firm wants to improve and the tool you’re considering.</p></PageIntro>
    <section className="company-section landing-section"><h2>{product ? `Let’s talk about ${product.name}.` : "Choose the work to start with."}</h2><p>Supported setup is part of the LawyerLabs offer across LawLibraryMCP, LegalX, Aliaser and LinchPin. The conversation helps establish fit, current availability and what your firm would need.</p><ul className="company-list"><li>The task your lawyers want to complete more efficiently.</li><li>Your current tools, firm size and who will use the product.</li><li>Your hosting preferences and which AI services you are willing to use.</li><li>Who will handle access, backups, updates and support.</li></ul><p>You can describe the work without sending client files or confidential precedents.</p></section>
    <section className="company-section company-tint landing-section"><h2>Agree the scope before setup.</h2><p>We’ll work through the selected product, responsibilities, deliverables and costs before work begins. Availability, timing and ongoing support are agreed for the particular setup.</p><p>Setup support concerns the selected products. It does not promise custom development, a managed service or an ongoing support contract.</p><Link to="/data-and-costs/">Understand data and running costs →</Link></section>
    <section id="schedule" className="company-section landing-section"><h2>Schedule a call</h2><div className="company-contact-placeholder"><p className="eyebrow">Online scheduling coming soon</p><p>Call booking will be available here shortly.</p><p>Please do not submit client information or confidential documents.</p></div></section>
  </CompanyShell>
}

export function AboutCompany() {
  return <CompanyShell><PageIntro eyebrow="About LawyerLabs" title="About LawyerLabs"><p>Practical tools and supported setup for law firms bringing AI into their work.</p></PageIntro>
    <section className="company-section landing-section"><h2>Built around the realities of a smaller firm.</h2><p>In a firm of 3–10 lawyers, the people doing legal work often also make the technology decisions. A useful tool needs to fit the work, the budget and the firm’s responsibilities for its information.</p><p>LawyerLabs helps firms explore tools for practice management, research and preparation, then work through what adopting one would involve.</p></section>
    <section className="company-section company-tint landing-section"><h2>Why we commit to open source.</h2><p>Open source is a structural choice, not a slogan. When client records and professional obligations are on the line, your firm should be able to inspect what runs on its server, hire any developer to extend it, and keep using its core tools without ongoing permission from a vendor.</p><p>Wherever a capable open-source application or standard format fits the work, we choose it first—combining our own open-core legal tools with proven open-source software rather than proprietary lock-in. Optional modules, hosting, AI usage and setup support stay clearly separated from your firm’s core ownership.</p><Link to="/data-and-costs/">Read about data, exports and costs →</Link></section>
    <section className="company-section landing-section"><h2>The lawyer’s judgment stays central.</h2><p>Tools can help organize work and bring useful information into view. The professional still checks the sources, reviews the output and decides what to use.</p><p>LawyerLabs provides products and product setup. Your firm remains responsible for its professional decisions.</p><div className="landing-cta"><Button asChild><CompanyHomeLink hash="#products">Explore products</CompanyHomeLink></Button><Button asChild variant="secondary"><Link to="/setup/">Talk about setup</Link></Button></div></section>
  </CompanyShell>
}

export function CompanyNotFound() {
  return <CompanyShell titleOverride="Page not found">
    <PageIntro eyebrow="Page not found" title="This page isn’t here.">
      <p>The link may have moved or been retired. Start from the LawyerLabs homepage or explore the current tools.</p>
      <div className="landing-cta"><Button asChild><CompanyHomeLink hash="#products">Explore products</CompanyHomeLink></Button><Button asChild variant="secondary"><CompanyHomeLink>Go to homepage</CompanyHomeLink></Button></div>
    </PageIntro>
  </CompanyShell>
}

// Keep existing entry points distinct: the personal-library service is not the firm's precedent service.
export function LaunchMCPPage() {
  return <CompanyShell><PageIntro eyebrow="Personal knowledge library" title="LaunchMCP"><p>A personal knowledge library for you and your AI tools.</p></PageIntro><section className="company-section landing-section"><p>LaunchMCP focuses on capturing and organizing personal knowledge separately from firm-wide collections.</p><p>For a firm’s templates, clauses and contracts, see <Link to="/lawlibrarymcp/">LawLibraryMCP</Link>.</p><CompanyHomeLink hash="#products">Explore the current products →</CompanyHomeLink></section></CompanyShell>
}

export function LawyerLabPage() {
  return <CompanyShell><PageIntro eyebrow="Document workspace" title="LawyerLab"><p>Explore bounded document workflows and review their output.</p></PageIntro><section className="company-section landing-section"><p>The workspace remains available at lawyerlab.ca. For document preparation, <Link to="/aliaser/">read about Aliaser</Link> and what to review before sharing a working copy.</p><p><a href="https://lawyerlab.ca/playground/">Open the playground</a></p></section></CompanyShell>
}

export function McpLanding() {
  return <CompanyShell><PageIntro eyebrow="Connections for AI tools" title="MCP tools"><p>Start with the information you want your AI assistant to use.</p></PageIntro><section className="company-section landing-section"><p><CompanyHomeLink hash="#products">Products</CompanyHomeLink></p><h2>Research or your firm’s precedents?</h2><p><Link to="/legalx/">LegalX</Link> connects compatible assistants to legal research tools. <Link to="/lawlibrarymcp/">LawLibraryMCP</Link> helps prepare and organize your firm’s precedent library.</p><p>For personal knowledge libraries, see <Link to="/launchmcp/">LaunchMCP</Link>.</p></section></CompanyShell>
}
