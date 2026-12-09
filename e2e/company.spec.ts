import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

test.use({ actionTimeout: 15_000, screenshot: "only-on-failure" })

const pages = ["/", "/linchpin/", "/draftsperson/", "/legalx/", "/aliaser/", "/lawlibrarymcp/", "/data-and-costs/", "/about/", "/setup/"]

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
        if (path === "/setup/") await page.screenshot({ path: `/tmp/lawyerlabs-setup-${viewport.width}.png`, fullPage: true })
      }
      expect(errors).toEqual([])
    })

    test("homepage product tabs switch the stage and navigate to product detail pages", async ({ page }) => {
      await page.goto("/", { waitUntil: "networkidle" })
      const tabs = page.getByRole("tablist", { name: "Explore products", exact: true })
      await expect(tabs.getByRole("tab")).toHaveCount(5)
      await tabs.getByRole("tab", { name: /LinchPin/ }).focus()
      await page.keyboard.press("End")
      await expect(tabs.getByRole("tab", { name: /Draftsperson/ })).toBeFocused()
      await expect(page.getByRole("heading", { name: "Turn interview notes into a draft you can check.", exact: true })).toBeVisible()
      await expect(page.locator(".product-showcase img")).toHaveAttribute("src", "/product-media/draftsperson/01-source-notes.png")
      await page.locator(".product-showcase img").evaluate(el => (el as HTMLImageElement).decode())
      await expect(page.locator("main video")).toHaveCount(0)
      await tabs.getByRole("tab", { name: /LegalX/ }).click()
      await expect(page.getByRole("heading", { name: "Find the authority behind your point.", exact: true })).toBeVisible()
      await expect(page.locator('.product-showcase a[href="/legalx/"]')).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
      expect(await tabs.evaluate(el => el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(await page.locator('[role="tabpanel"][data-state="active"]').evaluate(el => el.getBoundingClientRect().top))
      await expect(page.locator(".product-showcase .ll-button")).toHaveCount(0)
      expect(await page.locator(".landing-footer").evaluate(el => el.getBoundingClientRect().top - document.querySelector(".company-closing")!.getBoundingClientRect().bottom)).toBeCloseTo(0)
    })

    test("retired /products/ redirects to #products and a showcase product leads to its setup context", async ({ page }) => {
      await page.goto("/products/", { waitUntil: "networkidle" })
      await expect(page).toHaveURL(/\/#products$/)
      const tabs = page.getByRole("tablist", { name: "Explore products", exact: true })
      await tabs.getByRole("tab", { name: /LawLibraryMCP/ }).click()
      await page.locator('.product-showcase a[href="/lawlibrarymcp/"]').click()
      await expect(page.getByRole("heading", { name: "LawLibraryMCP", exact: true })).toBeFocused()
      await page.getByRole("link", { name: "Discuss your firm’s library", exact: true }).first().click()
      await expect(page).toHaveURL(/\/setup\/\?product=lawlibrarymcp$/)
      await expect(page.getByRole("heading", { name: "Let’s talk about LawLibraryMCP." })).toBeVisible()
      await expect(page.getByText("Online scheduling coming soon")).toBeVisible()
      await expect(page.locator("main form")).toHaveCount(0)
      await page.getByRole("navigation", { name: "Primary", exact: true }).getByRole("link", { name: "Products", exact: true }).click()
      await expect(page).toHaveURL(/\/#products$/)
      await expect(page.getByRole("heading", { name: "What would you like to work on?", exact: true })).toBeFocused()
    })
  })
}

test("product image tabs load and fit enlarged text", async ({ page }) => {
  for (const product of ["linchpin", "legalx", "aliaser", "lawlibrarymcp", "draftsperson"]) {
    await page.goto(`/${product}/`, { waitUntil: "networkidle" })
    await expect(page.locator("main video")).toHaveCount(0)
    await page.setViewportSize({ width: 320, height: 800 })
    await page.addStyleTag({ content: "html { font-size: 200% !important; }" })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), product).toBe(true)
    const tabs = page.getByRole("tablist", { name: `${product === "lawlibrarymcp" ? "LawLibraryMCP" : product === "legalx" ? "LegalX" : product === "linchpin" ? "LinchPin" : product === "aliaser" ? "Aliaser" : "Draftsperson"} demonstration` })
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
    if (product === "draftsperson") {
      await page.screenshot({ path: "/tmp/lawyerlabs-draftsperson-mobile-200.png", fullPage: true })
      await page.getByRole("link", { name: "See the workspace", exact: true }).first().click()
      await expect(tabs.getByRole("tab").first()).toHaveAttribute("aria-selected", "true")
      await expect(page.locator(".product-showcase img")).toBeVisible()
    }
  }
})
