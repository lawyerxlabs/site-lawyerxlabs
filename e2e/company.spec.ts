import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

test.use({ actionTimeout: 15_000, screenshot: "only-on-failure" })

const pages = ["/", "/linchpin/", "/legalx/", "/aliaser/", "/lawlibrarymcp/", "/our-approach/", "/compare-costs/", "/about/", "/setup/"]

for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
  test.describe(`${viewport.width}px company pages`, () => {
    test.use({ viewport })
    test("pages fit the viewport, keep footer spacing, and pass accessibility checks", async ({ page }) => {
      const errors: string[] = []
      page.on("pageerror", error => errors.push(error.message))
      for (const path of pages) {
        await page.goto(path, { waitUntil: "networkidle" })
        await expect(page.locator("h1")).toHaveCount(1)
        await expect(page.getByRole("navigation", { name: "Primary", exact: true })).toBeVisible()
        await expect(page.getByRole("navigation", { name: "Explore", exact: true })).toBeVisible()
        await expect(page.getByRole("navigation", { name: "Information", exact: true })).toBeVisible()
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), path).toBe(true)
        if (viewport.width === 390) {
          const headerMetrics = await page.evaluate(() => {
            const brand = document.querySelector(".site-header .brand")!.getBoundingClientRect()
            const setup = document.querySelector(".site-header .company-setup-link")!.getBoundingClientRect()
            const nav = document.querySelector('nav[aria-label="Primary"]')!.getBoundingClientRect()
            return { row1Delta: Math.abs(brand.top - setup.top), navBelowBrand: nav.top >= brand.bottom - 2 }
          })
          expect(headerMetrics.row1Delta, `${path} brand and setup CTA share row 1`).toBeLessThan(16)
          expect(headerMetrics.navBelowBrand, `${path} nav sits on row 2`).toBe(true)
        }
        if (path !== "/") {
          const footerGap = await page.evaluate(() => {
            const sections = document.querySelectorAll("main > section")
            const last = sections[sections.length - 1]!.getBoundingClientRect()
            const footer = document.querySelector(".landing-footer")!.getBoundingClientRect()
            return footer.top - last.bottom
          })
          expect(footerGap, `${path} keeps breathing room before footer`).toBeGreaterThan(40)
        }
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze()
        expect(violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(" ")).join(", ")}`), path).toEqual([])
        if (path === "/") await page.screenshot({ path: `/tmp/lawyerlabs-home-${viewport.width}.png`, fullPage: true })
        if (path === "/our-approach/") await page.screenshot({ path: `/tmp/lawyerlabs-approach-${viewport.width}.png`, fullPage: true })
        if (path === "/compare-costs/") await page.screenshot({ path: `/tmp/lawyerlabs-compare-${viewport.width}.png`, fullPage: true })
        if (path === "/setup/") await page.screenshot({ path: `/tmp/lawyerlabs-setup-${viewport.width}.png`, fullPage: true })
      }
      expect(errors).toEqual([])
    })

    test("homepage presents the ownership thesis, 3-step system, Renting vs. owning table, and meets the footer cleanly", async ({ page }) => {
      await page.goto("/", { waitUntil: "networkidle" })
      await expect(page.getByRole("heading", { name: "Stop renting your filing cabinet.", exact: true })).toBeVisible()
      await expect(page.getByRole("heading", { name: "Your firm’s value lives in its know-how. Don’t build it inside someone else’s platform.", exact: true })).toBeVisible()
      await expect(page.getByRole("heading", { name: "Three steps, one system.", exact: true })).toBeVisible()
      await expect(page.getByRole("heading", { name: "AI is making generic legal work cheap. Your firm’s own work is what stays valuable.", exact: true })).toBeVisible()
      await expect(page.getByRole("heading", { name: "Compare the two models.", exact: true })).toBeVisible()
      await expect(page.locator(".company-compare tbody tr")).toHaveCount(5)
      await expect(page.locator(".system-step")).toHaveCount(3)
      for (const img of await page.locator("main img").all()) {
        await img.evaluate(el => (el as HTMLImageElement).decode())
      }
      await expect(page.locator("main video")).toHaveCount(0)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
      expect(await page.locator(".landing-footer").evaluate(el => el.getBoundingClientRect().top - document.querySelector(".company-closing")!.getBoundingClientRect().bottom)).toBeCloseTo(0)
    })

    test("retired routes redirect to #products and Step 1 leads to LawLibraryMCP and setup context", async ({ page }) => {
      await page.goto("/products/", { waitUntil: "networkidle" })
      await expect(page).toHaveURL(/\/#products$/)
      await page.goto("/draftsperson/", { waitUntil: "networkidle" })
      await expect(page).toHaveURL(/\/#products$/)
      await page.locator('.system-process a[href="/lawlibrarymcp/"]').first().click()
      await expect(page.getByRole("heading", { name: "LawLibraryMCP", exact: true })).toBeFocused()
      await page.getByRole("link", { name: "Discuss your firm’s library", exact: true }).first().click()
      await expect(page).toHaveURL(/\/setup\/\?product=lawlibrarymcp$/)
      await expect(page.getByRole("heading", { name: "Let’s talk about LawLibraryMCP." })).toBeVisible()
      await expect(page.getByText("Online scheduling coming soon")).toBeVisible()
      await expect(page.locator("main form")).toHaveCount(0)
      await page.getByRole("navigation", { name: "Primary", exact: true }).getByRole("link", { name: "Products", exact: true }).click()
      await expect(page).toHaveURL(/\/#products$/)
      await expect(page.getByRole("heading", { name: "Three steps, one system.", exact: true })).toBeFocused()
    })
  })
}

test("product image tabs load and fit enlarged text", async ({ page }) => {
  for (const product of ["linchpin", "legalx", "aliaser", "lawlibrarymcp"]) {
    await page.goto(`/${product}/`, { waitUntil: "networkidle" })
    await expect(page.locator("main video")).toHaveCount(0)
    await page.setViewportSize({ width: 320, height: 800 })
    await page.addStyleTag({ content: "html { font-size: 200% !important; }" })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), product).toBe(true)
    const tabs = page.getByRole("tablist", { name: `${product === "lawlibrarymcp" ? "LawLibraryMCP" : product === "legalx" ? "LegalX" : product === "linchpin" ? "LinchPin" : "Aliaser"} demonstration` })
    await expect(tabs.getByRole("tab")).toHaveCount(3)
    for (let index = 0; index < 3; index++) {
      await tabs.getByRole("tab").nth(index).click()
      const image = page.locator(".product-showcase img")
      await expect(image).toHaveCount(1)
      await image.evaluate(el => (el as HTMLImageElement).decode())
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${product} view ${index}`).toBe(true)
    }
    await tabs.getByRole("tab").first().focus()
    await page.keyboard.press("ArrowRight")
    await expect(tabs.getByRole("tab").nth(1)).toHaveAttribute("aria-selected", "true")
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze()
    expect(violations.map(v => v.id), product).toEqual([])
  }
})
