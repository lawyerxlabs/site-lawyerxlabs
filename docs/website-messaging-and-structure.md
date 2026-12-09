# LawyerLabs website messaging and page structure

**Status:** Direction approved by owner, 2026-12-08; copy below is the agreed drafting baseline, subject to product-specific publication checks.

**Scope/authority:** Records the owner-approved brand interview and subsequent messaging proposal developed with an Astra sub-agent. The December 8 SecondBrain `internal/strategy/lawyerlabs/brand-brief.md` governs the business direction. This document translates it into website messaging and information architecture. It explicitly supersedes conflicting broad-audience, three-offering, educational-playground and guide-led acquisition direction in [the earlier product-page brief](products-page-brief.md) and [intent](intent/products-page.md). The narrower product copy in [BRANDING.md](BRANDING.md) is historical where it conflicts with this company-level direction; operational and legal facts are not superseded by positioning.

**Implementation:** Implemented in the local company pages on 2026-12-08: homepage, catalogue, five product details, Data & Costs, About and Setup. Legacy product/tool entry points remain reachable. Per the owner’s follow-up, Setup contains a labelled scheduling-form placeholder; no booking submission exists. No production deployment performed.

**Last verified:** 2026-12-08 — inspected `src/pages/Umbrella.tsx`, `src/routes.tsx`, `src/pages/WorkWithUs.tsx` and `src/pages/Commitments.tsx`. Product availability, hosting, prices, ownership, contact channels and live destinations not verified.

## Positioning

LawyerLabs helps law firms of 3–10 lawyers choose and set up practical tools for research, practice management and document preparation, with more control over their data and ongoing costs.

The immediate benefit is completing useful work more efficiently. The distinction is a supported path to independence: the firm understands where its data lives, which AI services receive it, what it can take when changing tools and what it costs to keep those tools running.

Public name: **LawyerLabs**. Company domain: **lawyerxlabs.com**. The older `lawyerlabs.ca` domain does not define the company brand; its routing and retirement require a separate decision.

Lead with recognizable legal work. Keep the Decision Layer philosophy as background rather than requiring visitors to learn a category before understanding the offer. AI supports the responsible lawyer's work and judgment.

## Homepage hero

**Eyebrow:** PRACTICAL TOOLS FOR LAW FIRMS

**Headline:** Bring AI into your practice. Keep control of how you work.

**Supporting copy:** Tools for legal research, practice management, and document preparation—with supported setup for your firm. Choose where your data lives, understand which AI services receive it, and know what it costs to keep your tools running.

**Primary action:** Explore products

**Secondary action:** Talk about setup

**Audience line:** Built around the needs of firms with 3–10 lawyers.

This audience is the primary positioning focus, not an eligibility cutoff.

### Alternatives considered

| Direction | Headline | Assessment |
|---|---|---|
| Work first | Run your practice. Research the law. Prepare the work. | Concrete and includes tools that do not require AI; less distinctive alone. |
| Ownership first | Your firm's tools. Your firm's data. Your choice. | Memorable, but needs immediate explanation to avoid overstating ownership or control. |

The recommended hero connects the firm's ambition to adopt AI with its concern about retaining control.

## Homepage sequence

### 1. Hero

Establish the audience, practical benefit and supported path. Product exploration is the primary action.

### 2. What would you like to work on?

Present five offerings by the task they support, linking to their internal detail pages.

| Offering and task | Proposed card copy | Next action |
|---|---|---|
| LinchPin — Manage the practice | Practice management for the day-to-day work of your firm. | Explore LinchPin |
| LegalX — Research a legal question | Legal research and knowledge tools accessible through compatible AI assistants. | Explore LegalX |
| Aliaser — Prepare a document for AI | Replace detected personal details with placeholders, then review what remains before sharing. | Explore Aliaser |
| Draftsperson (Beta) — Prepare a reviewable draft | Turn selected source notes into a separate draft for lawyer review. | Explore Draftsperson |
| LawLibraryMCP — Put your precedents to work | Digitize and organize your firm's templates, clauses, and contracts for use with AI. | Discuss your firm's library |

Use a clear availability label where required. A product card does not establish release readiness.

### 3. Stay in control as you adopt AI

Explain control through three concrete questions:

- Where will the firm's information live?
- Which AI services will receive it?
- What can the firm take with it when changing tools?

Explain the delivery direction: open source where possible, hosted on a server the firm controls, with supported setup. A firm-controlled server does not necessarily mean a physical server in the office. Firm hosting does not by itself mean information never reaches an external AI provider.

Link to **Your data & costs** and the relevant product details. Check each product's implementation before making present-tense promises.

### 4. Understand the ongoing costs

> Our model is to keep core functionality usable without a mandatory monthly LawyerLabs subscription. Hosting and AI usage can carry ongoing charges. Setup, maintenance, support, and optional additions may cost extra.

Avoid “everything is free,” “no ongoing costs,” guaranteed savings or an implication that every connected service is subscription-free. Product pages must explain applicable licences, restrictions and charges.

### 5. Start with one useful tool

> Tell us which tool you're considering and how your team handles that work today. We'll talk through the setup for your firm.

Explain supported setup across all offerings. Do not invent packages, turnaround times, maintenance terms or service-level commitments. Close with **Talk about setup**.

## Navigation

**Products · Your data & costs · About · Get setup help**

The logo links home. Get setup help is the main navigation button. Explore products remains the primary homepage action.

Remove Playground from company-level primary navigation; retain access in the relevant product context. Preserve existing working links until intentional routing decisions are implemented. No standalone MCP acquisition page is needed for the proposed journey.

Footer: product links, setup/contact, scoped privacy and terms. Verify the actual contracting entity and contact channel before publication.

## Internal pages

### Products — `/products/`

**Question:** Which tool fits the work I want to do?

Compare the five offerings by task, what the user starts with, expected output, current availability and setup needs. Present independent choices, not a mandatory sequence or integrated suite unless verified.

**Action:** Explore a product.

### Shared product-page structure

Use the same readable sequence on each detail page:

1. The task and intended user.
2. What the product does, illustrated by a verified example.
3. What the user must review and the product's limits.
4. Hosting, data handling, licence, costs and supported setup.
5. One clear next action, appropriate to actual readiness.

Separate current capabilities from proposed ones. Put technical connection details after the user understands the product's purpose.

| Page | Content and boundaries | Main action |
|---|---|---|
| LinchPin — `/products/linchpin/` | Practice-management use case; verified workflow example; current capabilities and limits; hosting; licence; costs and setup. | Explore LinchPin / Get setup help |
| LegalX — `/products/legalx/` | Verified research coverage; example question and source-linked output; source checking; compatible AI tools; connection and costs. | Get connected |
| Aliaser — `/products/aliaser/` | Synthetic before-and-after showing replacements and a missed detail; processing controls; review before sharing; setup options. Aliasing is not a guarantee of anonymity or privilege protection. | Try a sample, once its destination is verified |
| LawLibraryMCP — `/products/lawlibrarymcp/` | Digitizing and organizing templates, clauses and contracts; preparation process; intended permission-based access and source links; scope agreed during setup. Label unverified capabilities as proposed. | Discuss your firm's library |

Keep **LawLibraryMCP** as the product name and pair it with **Your firm's precedent library**. Explain MCP within connection instructions rather than making protocol knowledge a prerequisite.

### Your data & costs — `/data-and-costs/`

Answer where records live, what reaches an AI service, how access works, what can be exported and what costs continue. Explain firm hosting, open source where possible and the distinction between core functionality, running costs and optional services. Link to verified product-specific information.

**Action:** Ask about your setup.

Do not turn Aliaser's existing processing claims into company-wide guarantees. Keep `/commitments/` scoped to the actual document-processing product and preserve links from the application.

### Get setup help — `/setup/`

Explain supported setup for all five offerings, what to bring to an initial conversation and what responsibilities, deliverables and costs will be agreed before work begins. Start with the firm's task and selected product. Ask visitors not to send client files through the initial contact channel.

Use one verified contact method. Do not assume the existing `hello@lawyerlab.ca` mailbox is the new umbrella contact or invent a booking URL.

**Action:** Start a setup conversation.

Rework `/work-with-us/` into this role with an intentional alias or redirect after deciding routing. Its present disclaimer that setup is not promised conflicts with the approved offer and requires revision during implementation. Product setup remains distinct from RHH's bespoke consulting.

### About — `/about/`

Explain whom LawyerLabs serves, why it exists, the approach to open source and firm control, and the continuing responsibility of the lawyer. Use evidenced founder/origin information; avoid treating the philosophy as proof of product performance.

**Action:** Explore products.

### Privacy and terms

Keep accessible from the footer, with verified entity identity and clearly stated scope. Do not repurpose the existing application's privacy or terms as umbrella-wide terms without review.

## Portfolio and routing decisions

- **Launch lineup:** LinchPin, LegalX, Aliaser and LawLibraryMCP.
- **Draftsperson (Beta):** Included by owner decision on 2026-12-09. The underlying shared preview still displays DraftXSpace. Demonstrate synthetic source notes, a review instruction and the actual separate generated preview; do not imply production readiness.
- **IdeaLoop:** Excluded.
- **AI Legal Drafts and Caseviewer:** Not additions to this launch lineup without a further decision.
- **LaunchMCP:** Its existing personal-library description does not establish equivalence to LawLibraryMCP. No automatic rename or redirect is authorized.
- **Legacy entry points:** Decide treatment of `/products/lawyerlab/`, `/products/launchmcp/`, `/products/mcp/`, `/mcp/`, `/playground/` and `/mvp/` deliberately. Preserve functional routes and application authentication while changing the company presentation.
- **External destinations:** `https://linchpin.lawyerxlabs.com` and `https://mcp.legalx.ca` were supplied by the owner. Verify current use. The MCP endpoint belongs in connection instructions; it is not assumed to be a browser product page. Aliaser's final name and destination remain to be verified.

## Publication checks

Before implementing and publishing the wording, verify product availability, supported hosting, licence terms, exports, outbound data flows, applicable costs, contact methods and destinations. Distinguish company direction from present product capability. Keep commercial ownership and transfer evidence governed by the SecondBrain transition register.

Use synthetic examples only. Do not invent benchmarks, savings, certifications, guarantees or claims that the firm's information never leaves its server.

This approval covers messaging and structure. It does not establish a visual identity, change the live product, verify legal ownership or authorize a deployment.

## Local verification and preview

Run `npm test -- --maxWorkers=4` and `npm run build`. Company browser checks are available through `E2E_BASE_URL=http://127.0.0.1:7202 xvfb-run -a npm run e2e:company` against a running preview. They cover all nine company pages at 1440px and 390px, WCAG A/AA scans, horizontal overflow, heading focus, keyboard progression and the product-specific setup path. These checks do not exercise authenticated uploads or establish product readiness.

The setup page retains a visible “Schedule a call” placeholder at the owner's request. It collects no information and does not offer a working booking action.

## Product-page implementation — 2026-12-09

All five pages use AIDA: task-led promise, concrete problem and workflow, demonstrated payoff, then product and supported-setup actions. Each contains three named workflow screenshots inside a single tabbed stage (walkthrough videos were moved out of `public/` to `media/exports/`). LegalX links to `https://app.legalx.ca/` and Aliaser links to `https://lawyerlab.ca/playground/?workflow=docalias`. Capture provenance and limitations: [Product demonstrations](product-demonstrations.md).

## Tabbed product demonstrations and retired catalogue

The homepage uses five task-led product tabs above a shared compact screenshot stage, with an inline `Explore <Product> →` link from each tab panel to its top-level `/<slug>/` detail page (no showcase CTA buttons). The `/products/` parent prefix is retired: `/products/` redirects to `/#products` and `/products/<slug>/` redirects to `/<slug>/`; header and footer `Products` links target `/#products` with hash-aware scroll and heading focus. Each detail page uses three named workflow image tabs. Only the active image panel is mounted. Existing Radix tabs provide keyboard navigation and selected-state semantics. Mobile uses a two-row header (brand + Get setup help on row 1, primary links on row 2), grouped footer columns, and a wrapping two-column tab list without horizontal scrolling.

Preview polish: tabs sit above media on both surfaces. Labels, panel padding and media height are reduced (360px maximum media height). Only the homepage closing section meets the footer flush; inner company pages retain standard main bottom padding and footer separation.
