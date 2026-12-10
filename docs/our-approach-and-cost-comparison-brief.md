# Our approach and cost comparison: build brief

**Status:** Agreed page direction from the owner discussion on 2026-12-10. Copy below is a drafting baseline; pricing and service commitments remain subject to confirmation.

**Scope/authority:** Defines the next iteration of the company website’s explanatory page and separate cost-comparison lead flow. Refines [website messaging and structure](website-messaging-and-structure.md) for these pages only. Existing product contracts, licences and verified trust boundaries remain authoritative. The open issue list remains the implementation plan of record; this brief supplies design and copy requirements.

**Implementation:** Implemented locally for `/our-approach/` (superseding `/data-and-costs/` with a hash-preserving redirect) and `/compare-costs/` (`src/components/CostCalculator.tsx`, two-group layout with optional editable 5-lawyer example preset, navigation links, and route metadata). Setup booking link pending owner input.

**Last verified:** 2026-12-10 — inspected `src/pages/Umbrella.tsx`, `src/routes.tsx`, `src/components/CostCalculator.tsx`, `vite.config.ts` and the docs index. Latest local calculator revision passed 859 tests and the production build. Browser layout, live services, prices and provider commitments were not verified.

## Purpose and audience

Help a firm of roughly 3–10 lawyers understand a potentially unfamiliar way of buying and operating software. Readers should not need IT knowledge to understand the choices, responsibilities or costs.

Two pages have distinct jobs:

- **Our approach:** Explain ownership, security, cost, scalability and support through plain descriptions and comparison tables.
- **Compare your costs:** Let visitors estimate the financial difference for their firm, then optionally start a setup conversation. The calculator supports lead generation without requiring contact details to see results.

Do not turn the explanatory page into a calculator. Do not imply that self-hosting automatically provides better security or lower costs.

## Our approach: page structure

Proposed route: `/our-approach/`. Navigation label: **Our approach**.

### 1. Hero

Proposed headline: **Understand what your firm controls—and what it takes to run.**

Supporting copy: Compare traditional SaaS with our approach to ownership, security, costs, growth and support. Understand the choices before bringing a tool into your practice.

### 2. Short explainer

Explain the model before introducing comparisons:

> Your firm can run supported tools on infrastructure it controls and choose who maintains them. That brings choices about hosting, security, backups and support. We help you understand the setup and agree what is included before work begins.

A server can be rented infrastructure; it need not be a physical machine in the office. A firm-controlled tool may still send selected information to an external AI provider. Deployment options vary by product.

### 3. Five comparison sections

For each section, use a two-column layout: heading and plain-language explanation on the left; a small comparison table on the right. Stack explanation above table on mobile. Preserve proper table headings and readable text at narrow widths and enlarged text sizes.

Table column headings: **Traditional SaaS** and **Our approach**. A first column may name the question where needed. Describe common patterns with qualifications; do not assert that all SaaS products operate identically.

#### Ownership — What belongs to your firm?

Explain ownership through practical choices: where records live, what exports, whether the core software remains usable, and what happens if a provider relationship ends.

| Question | Traditional SaaS | Our approach |
|---|---|---|
| Where does it run? | The provider operates its platform under subscription terms. | Supported tools can run on infrastructure your firm controls. Confirm the product’s deployment options. |
| What can you take with you? | Exports and access after cancellation depend on the product and plan. | Agree export formats, access and dependencies before setup. Portability varies by tool. |
| Who can change it? | Changes depend on the provider’s roadmap and customization options. | Open-source components can be inspected and adapted under their licences, including by another qualified provider. |
| What happens if you stop paying? | Continued access depends on the service terms. | Core software rights depend on its licence; hosting, external services and paid additions still have their own requirements. |

#### Security — Who protects the information?

Explain that security includes user access, updates, backups, recovery and information sent to AI services. Hosting location alone does not establish security.

| Question | Traditional SaaS | Our approach |
|---|---|---|
| Who manages security? | The provider manages its platform; your firm remains responsible for its users and settings. | Your firm chooses an operator and agrees responsibility for server security, updates and access. |
| Where does information go? | Hosting and AI handling follow the provider’s available arrangements. | Review the chosen hosting and AI services, the information they receive and the applicable terms. |
| Who handles backups and recovery? | Check the provider’s backup, retention and recovery commitments. | Agree who runs backups, tests recovery and handles incidents, including associated costs. |

Do not promise certifications, response times, data residency, encryption details or superior security without product-specific evidence. [TRUST-CLAIMS.md](TRUST-CLAIMS.md) has a narrower document-tool scope; do not extend its claims to all products.

#### Cost — What will you actually pay?

Separate licence costs from the cost of operating the software. Avoid suggesting that open source means free operation.

| Question | Traditional SaaS | Our approach |
|---|---|---|
| Software charges | Often recurring fees per user or plan. | Confirm the selected core version and licence; paid modules or other software may have separate charges. |
| Hosting and AI | Hosting and some usage may be bundled; limits and extra charges vary. | Budget separately for hosting, storage, backups and AI usage where applicable. |
| Setup and ongoing work | Migration, training, add-ons or premium support may cost extra. | Include installation, migration, training, maintenance and your chosen support provider in the budget. |

Section link: **Could your firm save? Compare your costs.** Link to the separate calculator.

#### Scalability — What changes as your firm grows?

Distinguish adding people from increasing usage and capacity. No per-user core licence fee does not mean unlimited free growth.

| Question | Traditional SaaS | Our approach |
|---|---|---|
| Adding users | May require more paid seats or a higher plan. | Where the core licence has no per-user fee, adding users need not add core seat charges. Other services may still charge per user. |
| More documents or AI use | Capacity and usage are governed by the provider’s plans and limits. | Review server capacity, storage, AI usage, administration and support as demand grows. |
| Growing the setup | Choose among the provider’s available upgrades and integrations. | Scope changes with your chosen technical provider, subject to the tools’ capabilities and licences. |

#### Support — You choose who keeps it running.

Freedom to choose is the central message. A firm can contract directly with its own computer/IT provider for maintenance and support. LawyerLabs setup does not imply an ongoing managed service.

| Question | Traditional SaaS | Our approach |
|---|---|---|
| Who supports it? | Platform support comes from the vendor under its terms, sometimes alongside a firm’s IT provider. | Choose qualified internal staff or an independent technical provider. LawyerLabs services apply only where explicitly offered and agreed. |
| Who maintains it? | The vendor operates and updates its platform. | Name who owns updates, backups, access, monitoring and recovery before going live. |
| What happens when it fails? | Escalation and response depend on the support plan. | Agree incident ownership, availability, response expectations and fees with your chosen provider. |

Do not imply LawyerLabs provides maintenance, emergency response or support contracts by default. The firm’s freedom to choose must not obscure the need to assign responsibility.

### 4. Closing action

Headline: **Start with one useful tool.**

Invite the reader to discuss the task, available product, deployment options and responsibilities. Link to setup and offer the cost comparison as a secondary action. Do not label an inactive scheduling placeholder as a functioning booking service.

## Compare your costs: calculator and lead flow

### Entry and positioning

Page/navigation title: **Compare your costs**. Results heading: **Estimated cost**.

Suggested invitation: **Could your firm save? Compare your costs.** Do not promise a saving before calculation or assume the alternative is cheaper.

### Inputs

Reuse the existing calculator rather than creating a second implementation.

Current monthly spending, entered as whole-firm totals:

- Practice management.
- AI tools.
- Email and contact management, including CRM.

Other inputs:

- Number of users, used to show the estimated cost per user.
- Subscriptions the firm will retain; count bundled tools once.
- One-time setup, migration and training, including internal staff time.
- Monthly hosting and backups.
- Monthly AI usage.
- Monthly maintenance and support, including the firm’s chosen IT provider and internal administration.
- Monthly paid software and modules.

Current implementation uses CAD before tax, five users initially and blank cost fields. Blank costs must not silently become zero. Visitors explicitly enter zero where applicable.

Any future prefilled estimates need a source, scope, currency, pricing date and editable assumptions. No competitor price feed or named-vendor comparison is required for the first version.

### Calculation and display

- Current annual cost = current monthly category totals × 12.
- Proposed ongoing annual cost = retained subscriptions + hosting/backups + AI + maintenance/support + paid software, all monthly totals × 12.
- Proposed first-year cost = ongoing annual cost + one-time setup.
- Annual difference = current annual cost − the relevant proposed annual cost.
- Ongoing monthly cost per user = ongoing annual cost ÷ 12 ÷ users.

Show first-year and ongoing costs separately, with the difference labelled lower, higher or equal. Show results immediately, including when switching costs more. Do not require email, account creation or a sales call to reveal the answer.

State that these are planning estimates, not quotes. Compare equivalent capabilities and retain tools the proposed setup does not replace. Explain the flat 12-month assumption and exclusions such as tax, inflation and financing. Do not monetize productivity gains without defensible evidence.

### Optional lead action

After the result: **Discuss your estimate**.

Offer an optional contact path to discuss fit, setup and assumptions. Keep it separate from revealing the calculation. Do not request client files or confidential matter information.

Before implementing collection, confirm:

- Which existing form and backend should receive the enquiry; do not silently reuse waitlist consent for sales enquiries.
- Minimum contact fields, destination, retention and deletion handling.
- Whether the visitor chooses to include their estimate. Explain what will be sent; never transmit calculator entries automatically.
- Appropriate privacy notice and clear submission acknowledgement. Any marketing subscription must be separate and optional.
- Failure handling and a real contact/booking destination. The present setup page only has a scheduling placeholder.

Until those choices are settled, keep entries in page memory, with no persistence or network transmission. Do not present a placeholder as a submitted lead.

## Integration and build checklist

- Reuse `CompanyShell`, `PageIntro`, existing design tokens and table patterns in `src/pages/Umbrella.tsx` and `src/index.css`.
- Add the explanatory route and static title/social/canonical metadata through `src/routes.tsx` and `vite.config.ts`.
- Integrate Our approach into the company navigation and footer. Retain access to Your data & costs; its product-specific detail remains useful.
- Link the homepage’s existing comparison to Our approach for explanation and to Compare your costs for estimates. Avoid duplicating the full guide on the homepage.
- Keep `/compare-costs/` separate and reuse `CostCalculator`.
- Review overlapping copy on Your data & costs for consistency, without deleting useful disclosures or breaking existing routes.
- Update route/navigation tests and company browser coverage as links and pages change.
- Verify calculators with retained subscriptions, zero/missing/invalid values, higher costs and equal costs. Verify category totals, one-time costs and per-user arithmetic.
- Run `npm test` and `npm run build`; browser-check desktop/mobile layouts, keyboard operation, enlarged text, tables and result announcements.
- Deploy only when separately authorized, through the unified deployment procedure.

## Open decisions before publication

The page structure, five topics, choice of support provider and separate optional-lead calculator are agreed direction. The following are unresolved:

1. Exact product licences, deployment availability and paid components used in public comparisons.
2. Defensible default cost assumptions, if any. Continue with user-entered estimates until established.
3. Contact collection details above and a working setup/contact destination.
4. Final navigation placement of Our approach relative to Your data & costs and Compare your costs.
5. Final wording and service commitments. No security guarantee, lower-cost promise or maintenance obligation is created by this brief.
