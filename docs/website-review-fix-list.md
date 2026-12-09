## Implementation update — 2026-12-09

Five AIDA product pages now live at top-level routes (`/linchpin/`, `/legalx/`, `/aliaser/`, `/lawlibrarymcp/`, `/draftsperson/`) with hero actions and three tabbed visuals each (unused walkthrough MP4s and `social/` exports were moved out of `public/` into `media/`). The retired `/products/` parent prefix redirects cleanly (`/products/` → `/#products`, `/products/<slug>/` → `/<slug>/`), and each homepage showcase tab links directly to its `/<slug>/` page. LegalX links to `https://app.legalx.ca/`; Aliaser links to `https://lawyerlab.ca/playground/?workflow=docalias` with a recaptured playground input screenshot; Draftsperson is explicitly Beta; LawLibraryMCP uses proposed illustrations. Heading wrapping, 2-row mobile header, grouped Explore/Information footer, inner-page footer spacing, and the `1200×630` LawyerLabs OG share card were corrected. Remaining assessment checkboxes below are historical recommendations unless superseded here.

**Live verification update:** LegalX guest research on `https://app.legalx.ca/` was re-tested and succeeded, retrieving Ontario Rules of Civil Procedure r. 25.06 with its CanLII source link (`public/product-media/legalx/03-research-response.png`). Aliaser’s playground input was recaptured from `https://lawyerlab.ca/playground/?workflow=docalias`. See [capture evidence](product-demonstrations.md).

# LawyerLabs website review and fix list

**Status:** Assessment and tracked follow-up; not an implementation approval for every item.

**Scope/authority:** Records the owner's request to track responsiveness findings and assess all product pages. The [approved website direction](website-messaging-and-structure.md) governs messaging and launch scope. Items below are recommendations unless identified as an already-agreed fix.

**Implementation:** No application changes in this assessment. Scheduling deliberately remains a placeholder at the owner's request. Product and commercial changes require their own evidence and decisions.

**Last verified:** 2026-12-09. Reviewed current company routes and page source, the local built preview, earlier viewport/text-enlargement evidence, LinchPin's current README, LegalX's PRODUCT/brand ADR/marketing records, DraftXSpace's context and integration evidence, and this repo's trust-claim inventory. Repository documentation is evidence of documented design/status, not independent proof of current deployed behavior.

## Agreed shared fix list

- [ ] **Long-name wrapping:** Fix LawLibraryMCP heading/card overflow at 200% text size on a 390px viewport. The detail page expands to roughly 500px. Cover homepage cards, catalogue cards and detail-page headings with a shared wrapping rule; retain the name and readable type size.
- [ ] **Mobile header:** Place the brand and Get setup help on the first row, then Products / Your data & costs / About on the second. Current narrow-screen header takes roughly 185px and three rows. Retain keyboard focus and visible navigation.
- [ ] **Footer grouping:** Group Explore and Information links and place the scoped policy explanation beneath them. Preserve the document-tool scope; do not imply these are umbrella-wide privacy/terms.
- [ ] **Small-screen card height:** Reduce excessive empty space from equal-height carousel cards at 320px. Retain clear controls, hidden scrollbars, focus visibility and all four destinations.

Normal text layouts previously passed all nine company pages at 320, 390, 640, 768, 1024, 1440 and 1920px. Carousel controls/keyboard navigation worked at all seven widths. Text enlargement revealed the long-name issue above. These results do not establish Safari, physical-device or screen-reader behavior.

## Common product-page work

The current pages communicate scope and limits, but do not yet show enough of the product to support a confident adoption decision. All four put their main product action near the bottom. All lack actual product screenshots or captured demonstrations.

- [ ] Place an honest status and primary action in the product hero; repeat the action after the detail. Distinguish product exploration from a setup conversation.
- [ ] Explain a concrete task, starting material, output and human review step for each offering.
- [ ] Keep action-button styling consistent whether the button appears alone or inside an action group; standalone setup buttons currently retain underlined link text.
- [ ] Add one actual synthetic demonstration for existing tools. Label illustrations and proposed service examples accurately.
- [ ] Give each product a compact, evidenced summary of hosting, outbound AI data, licence/core access, exports, running costs and setup responsibility. Replace vague “confirm everything” prose with verified facts as they become available; retain unresolved facts explicitly.
- [ ] Review product-page facts against the corresponding version, not just the umbrella brand promise. Do not treat firm hosting as proof that data never reaches another service.
- [ ] Separate the statement “core functionality needs no mandatory LawyerLabs monthly subscription” from optional modules, hosted access and third-party running costs. Resolve commercial conflicts rather than hiding them in general copy.
- [ ] Add product-specific descriptions/share metadata and confirm canonical routes; the shared HTML currently supplies a generic company description and canonical URL while only document titles change per product.
- [ ] Complete the scheduling path as a separate, later task. Until then, preserve the clear placeholder rather than suggesting that a booking was submitted.

## LinchPin — `/products/linchpin/`

**Current strength:** Recognizable practice-management purpose, explicit beta boundary, self-hosting direction and a real product-site link. Current LinchPin README supports the practice-first description.

**Needs work:**

- [ ] Show a real synthetic matter workspace: clients/matters, tasks, files and review in context. Current “A matter's next step” is prose, not product proof.
- [ ] Bring Visit LinchPin and Discuss setup into the hero; make the beta stage visible beside them.
- [ ] Explain exactly what the free/open-source practice core includes. Current README identifies Apache 2.0 core code and separately licensed `ee/` code; do not describe the whole distribution or assistant as uniformly open source/free.
- [ ] Distinguish practice core, the Workspace Guide, optional assistant functionality and any separately packaged Finance capability. Do not imply core invoicing, bookkeeping or trust accounting: the current practice-only README excludes those core financial features and says trust is not built.
- [ ] Explain the supported installation path, server access, maintenance/backups, data export and the firm's responsibilities using the selected release's actual documentation.
- [ ] Keep the current development/readiness warning until a release-specific review justifies changing it. Avoid turning installation availability into production endorsement.

**Main action:** Visit LinchPin; secondary Discuss LinchPin setup.

## LegalX — `/products/legalx/`

**Current strength:** Distinguishes a connection endpoint from a browser application and retains the need to check legal sources.

**Needs work:**

- [ ] Lead with the legal research task rather than MCP. Explain MCP after the practical example.
- [ ] Define current coverage and public offering scope. Product records vary: an older PRODUCT document is casebriefs-focused, a later public-brand ADR includes casebriefs and ClauseLib, and operational records describe four domains. Reconcile against current supported access before advertising domains, corpus counts or completeness.
- [ ] Show one approved question → returned research material → source link example. The current paragraph explains research generally but does not show LegalX output. Use approved synthetic input and reviewed source material, not invented case citations or unmeasured speed claims.
- [ ] Name the actually verified compatible clients and supply version-appropriate connection instructions/authentication. The raw endpoint alone is not onboarding.
- [ ] Clarify whether the customer is using hosted LegalX access, a firm deployment, or a combination. The current hosted endpoint does not prove a firm-hosted corpus/service offering.
- [ ] Resolve the cost-model boundary. LegalX records describe plan-gated/paid hosted access, while the umbrella promises core use without a mandatory LawyerLabs subscription. State what that promise covers, what access may cost and what is optional before publishing a price or “free” claim.
- [ ] Move Get help connecting LegalX into the hero, retaining source checking and coverage limits in the body.

**Main action:** Get help connecting LegalX; introduce a self-service connection action only after the path is verified.

## Aliaser — `/products/aliaser/`

**Current strength:** The clearest start/input/output/review sequence. Its illustration usefully shows that remaining facts can identify a person. Hosted trial and firm deployment are distinguished.

**Needs work:**

- [ ] Promote Try a sample to the hero, with setup as the secondary action.
- [ ] Replace or supplement the current invented two-line illustration with captured output from an approved synthetic fixture: source, transformed copy and report. Keep an example of missed or remaining identifying context.
- [ ] Confirm that the button leads to an obvious synthetic-sample choice. It currently opens the docalias workspace, not a pre-executed sample result. Do not auto-consume read-once results or bypass verification.
- [ ] Settle customer naming across Aliaser / Alias / DocAliaser / LawyerLab. Keep backend IDs and legacy routes compatible; a copy decision does not require renaming the API workflow.
- [ ] Provide a compact, scoped processing summary (source, temporary results, review, deletion) grounded in the trust-claim inventory. Revalidate older operator-attested controls before presenting them as newly verified.
- [ ] Define the actual supported firm-hosted package and its costs before suggesting it has the public workspace's identical behavior.

**Main action:** Try a synthetic sample; secondary Discuss Aliaser setup.

## LawLibraryMCP — `/products/lawlibrarymcp/`

**Current strength:** Fits the owner-approved templates/clauses/contracts scope and correctly starts with a setup conversation. It does not present source links or permissions as already verified capabilities.

**Needs work:**

- [ ] Keep the product name, but lead the explanation with “Your firm's precedent library.” Fix enlarged-text name wrapping.
- [ ] Move Discuss your firm's library to the hero.
- [ ] Describe proposed deliverables concretely: selected source material, an organized library, agreed access/connection arrangements, and an agreed way to check sources. Do not turn those requirements into claims of a delivered system.
- [ ] Show a clearly labelled proposed example: a lawyer asks for an applicable clause, inspects the source contract/template and checks context/version before reusing it. Do not imply automatic legal selection or approval.
- [ ] Describe the setup sequence: scope and authority → material preparation → library organization → access and AI connection → lawyer review/handover. Agree acceptance and costs before work starts.
- [ ] Clarify how updates, obsolete precedents, ownership/permissions and ongoing maintenance will be handled. Record undecided responsibilities rather than implying a managed knowledge service is included.
- [ ] Distinguish the firm's private materials from LegalX's research/reference material and from DraftXSpace's writing workspace. Do not expand the initial offer to past matter archives or general research ingestion.

**Main action:** Discuss your firm's library. No self-service upload or trial until separately authorized and implemented.

## Draftsperson — Beta (implementation supersedes assessment)

Included by owner decision on 2026-12-09 at `/products/draftsperson/`. Three actual shared-preview screenshots and a 35-second film show fictional source notes, the instruction and a separate generated preview with Keep/Discard controls. The underlying app still displays DraftXSpace. Production authentication and release readiness remain unverified.

## Existing legacy product routes

- [ ] **`/products/launchmcp/`:** Retained personal-library proposal. Decide its public future. Do not automatically rename or redirect it to LawLibraryMCP: the audiences and material differ.
- [ ] **`/products/lawyerlab/`:** Retained entry to the existing workspace. Review naming and cross-surface old-domain links, then agree a compatibility/redirect plan. It should not compete with LawyerLabs as another company brand.
- [ ] **`/products/mcp/` and `/mcp/`:** Keep useful connection/context links; avoid reintroducing MCP as the primary product category. Preserve working links until the route plan is agreed.

## Recommended order

1. Fix enlarged-text overflow and the agreed header/footer/card-layout issues.
2. Confirm product facts, licensing/access boundaries, live destinations and commercial model; settle DraftXSpace placement.
3. Add hero actions, compact product facts and one concrete example per offering.
4. Add captured demonstrations/screenshots for existing tools and clearly labelled proposed examples for the library service.
5. Implement the scheduling form separately, verify product metadata and agree legacy routing.
6. Recheck desktop/mobile, enlarged text, keyboard navigation and actual product handoffs on the implementation candidate.

## Evidence and limits

The local built preview and company source establish what these pages currently say. Product repository READMEs/ADRs establish documented capability and status only. Earlier responsiveness artifacts are under `/tmp/lawyerlabs-responsive/`; this review's page captures are under `/tmp/lawyerlabs-product-review/`. These temporary captures are not committed product assets.

This review does not verify authenticated product workflows, legal-source accuracy, live subscriptions/billing, corporate transfer state, Safari, physical-device behavior or screen-reader output. No application code, public routes or production deployment changed as part of the assessment.
