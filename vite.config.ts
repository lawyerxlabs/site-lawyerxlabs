import fs from "node:fs"
import path from "node:path"
import { defineConfig, loadEnv } from "vite"
import type { Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

// Static head metadata is LawyerLabs by default. The Signal Lawyers build points
// absolute URLs (canonical, og:url, share image) at its own host and image.
const SIGNAL_TITLE = "Signal Lawyers — Know what you are signing, before you sign it"
const SIGNAL_DESCRIPTION = "Preparation tools for Ontario transactions. Signal Lawyers workflows require sign-in. Outputs support preparation and do not replace legal advice."
const SIGNAL_ALT = "Signal Lawyers: Know what you are signing, before you sign it. Preparation tools for Ontario transactions."

export interface RouteMeta {
  slug: string
  title: string
  description: string
  image: string
  imageWidth: number
  imageHeight: number
  imageAlt: string
}

export const COMPANY_ROUTE_META: RouteMeta[] = [
  {
    slug: "linchpin",
    title: "LinchPin — LawyerLabs",
    description: "Your firm’s filing cabinet—on a server you control. Open-source practice management for clients, matters, tasks and files.",
    image: "product-media/linchpin/01-workspace.png",
    imageWidth: 1440,
    imageHeight: 1000,
    imageAlt: "LinchPin workspace showing today’s deadlines and active firm matters.",
  },
  {
    slug: "legalx",
    title: "LegalX — LawyerLabs",
    description: "Start an Ontario legal research question in your browser, inspect source-backed provisions linked to CanLII, and verify every authority.",
    image: "product-media/legalx/03-research-response.png",
    imageWidth: 1440,
    imageHeight: 1000,
    imageAlt: "LegalX workspace showing an Ontario Rules of Civil Procedure provision linked to CanLII.",
  },
  {
    slug: "aliaser",
    title: "Aliaser — LawyerLabs",
    description: "Replace detected personal information in a PDF or DOCX with placeholders and review the replacement report before sharing with AI.",
    image: "product-media/aliaser/01-synthetic-input.png",
    imageWidth: 1440,
    imageHeight: 1000,
    imageAlt: "Aliaser workspace in the LawyerLab playground with a document ready to process.",
  },
  {
    slug: "lawlibrarymcp",
    title: "LawLibraryMCP — LawyerLabs",
    description: "Prepare your firm’s templates, clauses and contracts as a private precedent library that AI can draw on and your lawyers can verify against the source.",
    image: "product-media/lawlibrarymcp/01-selected-precedents.png",
    imageWidth: 1440,
    imageHeight: 1000,
    imageAlt: "LawLibraryMCP precedent library workflow overview.",
  },
  {
    slug: "draftsperson",
    title: "Draftsperson — LawyerLabs",
    description: "Turn interview notes or transcripts into a separate working draft so lawyers can check dates, attribution and uncertainty before keeping a line.",
    image: "product-media/draftsperson/03-draft-review.png",
    imageWidth: 1440,
    imageHeight: 1000,
    imageAlt: "Draftsperson beta workspace showing a separate generated draft ready for lawyer review.",
  },
  {
    slug: "data-and-costs",
    title: "Your data & costs — LawyerLabs",
    description: "Open-source-first tools, real exports, and clear economics: understand where your firm’s data lives, which AI services see it, and what it costs to leave.",
    image: "share-lawyerlab.png",
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "LawyerLabs — stop renting your filing cabinet.",
  },
  {
    slug: "about",
    title: "About — LawyerLabs",
    description: "Open-source-first legal tools and supported setup for law firms of 3–10 lawyers bringing AI into their practice on their own terms.",
    image: "share-lawyerlab.png",
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "LawyerLabs — practical tools for law firms.",
  },
  {
    slug: "setup",
    title: "Get setup help — LawyerLabs",
    description: "Work with LawyerLabs to select, self-host and set up practical AI and practice tools for your law firm.",
    image: "share-lawyerlab.png",
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "LawyerLabs — supported setup for law firms.",
  },
]

export function applyRouteMeta(html: string, meta: RouteMeta) {
  const url = `https://lawyerxlabs.com/${meta.slug}/`
  const imageUrl = `https://lawyerxlabs.com/${meta.image}`
  return html
    .replace(/<title>[^<]*<\/title>/g, `<title>${meta.title}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, `$1${meta.description}`)
    .replace(/(<link rel="canonical" href=")[^"]*/g, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/g, `$1${url}`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, `$1${meta.title}`)
    .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*/g, `$1${imageUrl}`)
    .replace(/(<meta property="og:image:width" content=")[^"]*/g, `$1${meta.imageWidth}`)
    .replace(/(<meta property="og:image:height" content=")[^"]*/g, `$1${meta.imageHeight}`)
    .replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*/g, `$1${meta.imageAlt}`)
}

export function applySurfaceMeta(html: string, surface: string) {
  if (surface !== "signal-lawyers") return html
  return html
    .replace(/<title>[^<]*<\/title>/g, `<title>${SIGNAL_TITLE}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, `$1${SIGNAL_DESCRIPTION}`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, `$1${SIGNAL_TITLE}`)
    .replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*/g, `$1${SIGNAL_ALT}`)
    .replace(/share-(?:lawyerlab|playground)\.png/g, "share-signal.png")
    .replaceAll("https://lawyerxlabs.com/", "https://lab.signallawyers.ca/")
    .replaceAll("https://lawyerlab.ca/", "https://lab.signallawyers.ca/")
    .replace(/<meta property="og:site_name" content="[^"]*" \/>/, '<meta property="og:site_name" content="Signal Lawyers" />')
    .replace(/LawyerLabs?/g, "Signal Lawyers")
}

export default defineConfig(({ mode }) => {
  const surface = loadEnv(mode, import.meta.dirname, "VITE_").VITE_SURFACE ?? ""
  const surfaceMeta: Plugin = { name: "surface-meta", transformIndexHtml: (html) => applySurfaceMeta(html, surface) }
  const companyRouteMeta: Plugin = {
    name: "company-route-meta",
    closeBundle() {
      if (surface && surface !== "lawyerlab") return
      const distDir = path.resolve(import.meta.dirname, "dist")
      const indexPath = path.join(distDir, "index.html")
      if (!fs.existsSync(indexPath)) return
      const baseHtml = fs.readFileSync(indexPath, "utf8")
      for (const meta of COMPANY_ROUTE_META) {
        const routeDir = path.join(distDir, meta.slug)
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, "index.html"), applyRouteMeta(baseHtml, meta))
      }
    },
  }
  return {
    plugins: [react(), tailwindcss(), surfaceMeta, companyRouteMeta],
    resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
    base: "/",
    build: {
      outDir: "dist",
      emptyOutDir: true,
      rollupOptions: { input: { main: path.resolve(import.meta.dirname, "index.html"), playground: path.resolve(import.meta.dirname, "playground/index.html") } },
    },
    server: {
      host: "0.0.0.0",
      port: 7200,
      proxy: { "/v1": "http://localhost:7100", "/hr/v1": "http://localhost:7100", "/v2/hr": "http://localhost:7100", "/onboard/v1": "http://localhost:7100", "/tx/v1": "http://localhost:7100" },
    },
  }
})
