// @vitest-environment jsdom
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { AppRoutes } from "@/routes"
import { BrowserRouter, useLocation } from "react-router-dom"

const state = vi.hoisted(() => ({ id: "signal-lawyers" }))

vi.mock("@/App", () => ({ default: () => <p data-testid="mvp-app" /> }))
vi.mock("@/surface", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/surface")>()
  return { ...actual, get surface() { return actual.SURFACES[state.id as keyof typeof actual.SURFACES] } }
})

function Location() {
  const location = useLocation()
  return <output>{location.pathname + location.search + location.hash}</output>
}

beforeEach(() => {
  state.id = "signal-lawyers"
})

afterEach(cleanup)

describe("surface routes", () => {
  it.each([
    ["/legalx/", "LegalX"],
    ["/linchpin/", "LinchPin"],
    ["/draftsperson/", "Draftsperson"],
    ["/aliaser/", "Aliaser"],
    ["/lawlibrarymcp/", "LawLibraryMCP"],
    ["/data-and-costs/", "Your data. Your choices. Your running costs."],
    ["/setup/", "Start with one useful tool."],
    ["/about/", "About LawyerLabs"],
    ["/launchmcp/", "LaunchMCP"],
    ["/lawyerlab/", "LawyerLab"],
    ["/mcp/", "MCP tools"],
  ])("serves %s with its product title", async (path, heading) => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", path)
    render(<BrowserRouter><AppRoutes /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("h1")?.textContent).toBe(heading))
    expect(document.title).toMatch(/ — LawyerLabs$/)
  })

  it.each(["signal-lawyers", "human-resources"])("links to the LawyerLab playground and LawyerLabs home from the %s surface", async (id) => {
    state.id = id
    window.history.replaceState({}, "", "/lawyerlab/")
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("h1")?.textContent).toBe("LawyerLab"))
    expect(document.querySelector('main a[href="https://lawyerlab.ca/playground/"]')).not.toBeNull()
    expect(document.querySelector('header a[aria-label="LawyerLabs home"]')).toHaveAttribute("href", "https://lawyerxlabs.com/")
    expect(document.querySelector('footer a.brand')).toHaveAttribute("href", "https://lawyerxlabs.com/")
  })

  it.each(["signal-lawyers", "human-resources"])("keeps document-tool links scoped to lawyerlab.ca from %s company pages", async (id) => {
    state.id = id
    window.history.replaceState({}, "", "/aliaser/")
    render(<BrowserRouter><AppRoutes /></BrowserRouter>)
    expect(document.querySelector('main a[href="https://lawyerlab.ca/playground/?workflow=docalias"]')).not.toBeNull()
    expect(document.querySelector('main a[href="https://lawyerlab.ca/commitments/"]')).not.toBeNull()
    expect(document.querySelector('footer a[href="https://lawyerlab.ca/privacy/"]')).not.toBeNull()
    fireEvent.click(document.querySelector<HTMLAnchorElement>('nav[aria-label="Primary"] a[href="/about/"]')!)
    await waitFor(() => expect(document.querySelector("h1")?.textContent).toBe("About LawyerLabs"))
  })

  it("focuses the new heading and resets scroll when navigating from the homepage showcase to a product", async () => {
    state.id = "lawyerlab"
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {})
    window.history.replaceState({}, "", "/")
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    fireEvent.click(document.querySelector<HTMLAnchorElement>('.product-showcase a[href="/linchpin/"]')!)
    await waitFor(() => expect(document.title).toBe("LinchPin — LawyerLabs"))
    expect(document.activeElement).toBe(document.querySelector("h1"))
    expect(scroll).toHaveBeenCalledWith(0, 0)
    scroll.mockRestore()
  })

  it("restores the product surface title when leaving company pages", async () => {
    state.id = "lawyerlab"
    document.title = "Stale company title"
    window.history.replaceState({}, "", "/lawyerlab/")
    const { unmount } = render(<BrowserRouter><AppRoutes /></BrowserRouter>)
    await waitFor(() => expect(document.title).toBe("LawyerLab — LawyerLabs"))
    unmount()
    expect(document.title).toBe("LawyerLab")
  })

  it("redirects signal-lawyers /mvp/ to its home", async () => {
    window.history.replaceState({}, "", "/mvp/")
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("output")?.textContent).toBe("/playground/?workflow=term-isolation"))
  })

  it("redirects legacy transaction-intake paths to term-isolation", async () => {
    for (const path of ["/mvp/transaction-intake", "/playground/transaction-intake"]) {
      cleanup()
      window.history.replaceState({}, "", path)
      render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
      await waitFor(() => expect(document.querySelector("output")?.textContent).toBe("/playground/?workflow=term-isolation"))
    }
  })

  it("introduces the five offerings and routes visitors to products or supported setup", async () => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", "/")
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    expect(document.querySelector("h1")?.textContent).toBe("Stop renting your filing cabinet. Bring AI into your practice on your terms.")
    expect(document.body.textContent).toContain("3–10 lawyers")
    const nav = document.querySelector('nav[aria-label="Primary"]')!
    expect([...nav.querySelectorAll("a")].map(a => a.getAttribute("href"))).toEqual(["/#products", "/data-and-costs/", "/about/"])
    expect(document.querySelector('header a.company-setup-link')).toHaveAttribute("href", "/setup/")
    expect(nav.querySelector('a[href="/playground/"]')).toBeNull()
    expect(document.querySelectorAll('[role="tablist"][aria-label="Explore products"] [role="tab"]')).toHaveLength(5)
    expect(document.querySelector(".company-hero img")).toHaveAttribute("src", "/product-media/filing-cabinet.webp")
    expect(document.querySelector(".product-showcase img")).toHaveAttribute("src", "/product-media/linchpin/01-workspace.png")
    expect(document.querySelector('.product-showcase a[href="/linchpin/"]')).not.toBeNull()
    expect(document.querySelector('main a[href="/launchmcp/"]')).toBeNull()
    expect(document.querySelector('main a[href="/setup/"]')).not.toBeNull()
    expect(document.querySelector('footer nav[aria-label="Explore"]')).not.toBeNull()
    expect(document.querySelector('footer nav[aria-label="Information"]')).not.toBeNull()
    expect(document.body.textContent).toContain("Hosting and AI usage can carry ongoing charges")
  })

  it("switches the homepage product stage with labelled tabs and links to each product page", () => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", "/")
    render(<BrowserRouter><AppRoutes /></BrowserRouter>)
    const tabs = document.querySelectorAll<HTMLButtonElement>('[role="tablist"][aria-label="Explore products"] [role="tab"]')
    expect(tabs).toHaveLength(5)
    expect(tabs[0]).toHaveAttribute("aria-selected", "true")
    fireEvent.mouseDown(tabs[4], { button: 0, ctrlKey: false })
    expect(tabs[4]).toHaveAttribute("aria-selected", "true")
    expect(document.querySelector(".product-showcase img")).toHaveAttribute("src", "/product-media/draftsperson/01-source-notes.png")
    expect(document.querySelector('.product-showcase a[href="/draftsperson/"]')).not.toBeNull()
    expect(document.querySelector(".product-showcase .landing-cta, .product-showcase .ll-button")).toBeNull()
    expect(document.querySelectorAll("main video")).toHaveLength(0)
  })

  it.each(["/products", "/products/", "/Products/"])("redirects retired catalogue route %s to the homepage products section", async (path) => {
    state.id = "lawyerlab"
    const scrollIntoView = vi.fn()
    Element.prototype.scrollIntoView = scrollIntoView
    window.history.replaceState({}, "", path)
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("output")?.textContent).toBe("/#products"))
    expect(document.querySelector("h1")?.textContent).toBe("Stop renting your filing cabinet. Bring AI into your practice on your terms.")
    expect(scrollIntoView).toHaveBeenCalled()
  })

  it("keeps the product navigation active on product detail pages and links Aliaser to lawyerlab.ca/playground", () => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", "/aliaser/")
    render(<BrowserRouter><AppRoutes /></BrowserRouter>)
    const products = document.querySelector('nav[aria-label="Primary"] a[href="/#products"]')
    expect(products).toHaveClass("active")
    expect(products).not.toHaveAttribute("aria-current")
    expect(document.querySelector('main a[href="https://lawyerlab.ca/playground/?workflow=docalias"]')).not.toBeNull()
    expect(document.body.textContent).toContain("Detection can miss a name")
  })

  it.each([
    ["/products/linchpin/", "/linchpin/"],
    ["/products/legalx/", "/legalx/"],
    ["/products/aliaser/", "/aliaser/"],
    ["/products/lawlibrarymcp/", "/lawlibrarymcp/"],
    ["/products/draftsperson/", "/draftsperson/"],
    ["/products/launchmcp/", "/launchmcp/"],
    ["/products/lawyerlab/", "/lawyerlab/"],
    ["/products/mcp/", "/mcp/"],
  ])("redirects legacy %s to top-level %s", async (from, to) => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", from)
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("output")?.textContent).toBe(to))
  })

  it.each(["linchpin", "legalx", "aliaser", "lawlibrarymcp", "draftsperson"])("provides three labelled image tabs for %s", id => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", `/${id}/`)
    render(<BrowserRouter><AppRoutes /></BrowserRouter>)
    expect(document.querySelectorAll('[role="tablist"] [role="tab"]')).toHaveLength(3)
    expect(document.querySelector("main video")).toBeNull()
    expect(document.querySelector(".company-hero .landing-cta a")).not.toBeNull()
    if (id === "legalx") {
      expect(document.querySelector('main a[href="https://app.legalx.ca/"]')).not.toBeNull()
      expect(document.querySelector(".product-evidence")?.textContent).toContain("app.legalx.ca")
    }
    if (id === "draftsperson") expect(document.querySelector(".company-hero")?.textContent).toContain("Beta")
    const tabs = document.querySelectorAll<HTMLButtonElement>('[role="tablist"] [role="tab"]')
    for (const tab of Array.from(tabs)) {
      fireEvent.mouseDown(tab, { button: 0, ctrlKey: false })
      expect(tab).toHaveAttribute("aria-selected", "true")
      expect(document.querySelectorAll(".product-showcase img")).toHaveLength(1)
      expect(document.querySelector(".product-showcase img")).toHaveAttribute("alt")
      expect(document.querySelector("main video")).toBeNull()
    }
    if (id === "draftsperson") fireEvent.click(document.querySelector<HTMLAnchorElement>('.company-hero a[href="#walkthrough"]')!)
    else fireEvent.mouseDown(tabs[0], { button: 0, ctrlKey: false })
    expect(tabs[0]).toHaveAttribute("aria-selected", "true")
  })

  it("offers a conversation rather than an upload for the firm's precedent library", () => {
    window.history.replaceState({}, "", "/lawlibrarymcp/")
    render(<BrowserRouter><AppRoutes /></BrowserRouter>)
    expect(document.querySelector('main a[href="/setup/?product=lawlibrarymcp"]')).not.toBeNull()
    expect(document.querySelector('main input[type="file"]')).toBeNull()
    expect(document.body.textContent).toContain("templates, clauses and contracts")
    expect(document.body.textContent).toContain("Setup service")
  })

  it("serves MCP details at /mcp/ and links back to products", async () => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", "/mcp/")
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("h1")?.textContent).toBe("MCP tools"))
    expect(document.querySelector('main a[href="/#products"]')?.textContent).toBe("Products")
    expect(document.querySelector('nav[aria-label="Primary"] a[href="/#products"]')).toHaveClass("active")
    expect(document.querySelector("output")?.textContent).toBe("/mcp/")
  })

  it("renders the LawyerLabs 404 page inside the company shell on unknown paths", async () => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", "/nonexistent-route/")
    render(<BrowserRouter><AppRoutes /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("h1")?.textContent).toBe("This page isn’t here."))
    expect(document.title).toBe("Page not found — LawyerLabs")
    expect(document.querySelector('main a[href="/#products"]')).not.toBeNull()
  })

  it("redirects legacy /products/mcp/ to /mcp/", async () => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", "/products/mcp/")
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("output")?.textContent).toBe("/mcp/"))
  })

  it("redirects / to the playground for signal-lawyers", async () => {
    window.history.replaceState({}, "", "/")
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("output")?.textContent).toBe("/playground/?workflow=term-isolation"))
  })

  it("keeps lawyerlab /mvp/ reachable", async () => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", "/mvp/")
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector('[data-testid="mvp-app"]')).not.toBeNull())
    expect(document.querySelector("output")?.textContent).toBe("/mvp/")
  })

  it.each([
    ["/login/", "Sign in to LawyerLab"],
    ["/access-pending/", "Your access request is pending"],
  ])("serves lawyerlab auth route %s", async (path, heading) => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", path)
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector(".auth-copy h1")?.textContent).toBe(heading))
    expect(document.querySelector("output")?.textContent).toBe(path)
  })

  it.each([
    ["signal-lawyers", "/login/", "Sign in to Signal Lawyers"],
    ["signal-lawyers", "/access-pending/", "Your access request is pending"],
    ["human-resources", "/login/", "Sign in to Human Resources Lab"],
    ["human-resources", "/access-pending/", "Your access request is pending"],
  ])("serves %s auth route %s without redirecting", async (id, path, heading) => {
    state.id = id
    window.history.replaceState({}, "", path)
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector(".auth-copy h1")?.textContent).toBe(heading))
    expect(document.querySelector("output")?.textContent).toBe(path)
  })

  it("serves the static commitments and work-with-us pages for lawyerlab", async () => {
    state.id = "lawyerlab"
    window.history.replaceState({}, "", "/commitments/")
    const { unmount } = render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("#page-title")?.textContent).toBe("Our commitments, and where they end"))
    unmount()
    window.history.replaceState({}, "", "/work-with-us/")
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("h1")?.textContent).toBe("Start with one useful tool."))
    expect(document.querySelector("output")?.textContent).toBe("/setup/")
    expect(document.querySelector("#schedule")?.textContent).toContain("Online scheduling coming soon")
    expect(document.querySelector("main form")).toBeNull()
  })

  it.each(["/playground/hr/hiring", "/mvp/hr/hiring"])("redirects legacy %s to the hr-hiring playground entry", async (path) => {
    state.id = "human-resources"
    window.history.replaceState({}, "", path)
    render(<BrowserRouter><AppRoutes /><Location /></BrowserRouter>)
    await waitFor(() => expect(document.querySelector("output")?.textContent).toBe("/playground/?workflow=hr-hiring"))
  })
})
