# LawyerLabs product pages: working brief

**Status:** Working brief based on the confirmed [statement of intent](intent/products-page.md). Product descriptions below express positioning, not a claim that the offerings are released. Publication requires product-specific verification and approval.

## Purpose and audience

Help a professional who is curious about AI understand its role in decisions, then choose one of three independent paths. Do not present the offerings as stages of a required journey.

## Shared journey

1. A visitor explores the company homepage or product catalogue.
2. The shared, email-gated visual guide and short exercise offer an introduction to AI in the Decision Layer.
3. Follow-up helps the reader understand and choose among the offerings.
4. Each product page offers a path to request a conversation once an approved destination exists. The guide is not a prerequisite for exploring the pages.

The guide, form, consent language, email delivery and follow-up do not yet exist as verified deliverables. Do not add a dead-end CTA or imply newsletter consent.

## Proposed routes

| Route | Purpose |
| --- | --- |
| `/` | Approved company narrative and an introduction to all three offerings. |
| `/products/` | Catalogue presenting LegalX, LaunchMCP and LawyerLab as peers. |
| `/products/legalx/` | Adaptable Ontario case-law MCP. |
| `/products/launchmcp/` | Personal knowledge-library service. |
| `/products/lawyerlab/` | Educational playground introduction. |
| `/playground/` | Existing LawyerLab workspace; preserve current workflow and auth behavior. |

The destination for existing `/mcp/` and `/products/mcp/` links remains unresolved. Preserve their function until the intended meaning is confirmed; do not silently route a broader MCP link to one product.

## Homepage products section

Show three equally weighted cards leading to their respective product pages. Use concise, verified copy that distinguishes legal research, a personal knowledge library, and educational workflow exploration. Offer the shared guide only after its content and delivery are ready.

## Product catalogue

**Job:** Help visitors distinguish the three paths and choose one.

Use a short introduction and three cards:

| Offering | Working positioning | Link |
| --- | --- | --- |
| LegalX | An Ontario case-law MCP that can be configured and extended for a research workflow. | `/products/legalx/` |
| LaunchMCP | A service for building an owned, portable personal knowledge library for the person and their AI tools. | `/products/launchmcp/` |
| LawyerLab | An introduction to an educational AI-workflow playground. | `/products/lawyerlab/` |

These are working positioning statements, not verified availability claims. Verify what can be delivered, including ownership and portability, before publishing them as promises.

## LegalX detail

**Visitor:** Someone seeking a legal-research tool that can be configured and extended for their workflow.

**Offer direction:** `mcp-legalx`, focused on Ontario case-law research. Do not conflate it with `app-legalx`, the broader matter/research/document workspace.

**Page should cover:** the research context, what can be adapted once verified, limits and human review, and a product-specific conversation request when a destination exists.

**Publication gate:** The `mcp-legalx` product brief describes a pre-launch case-brief service and legal qualifications before onboarding. Verify public name, access, sources, delivery model, legal and commercial boundaries. Do not promise self-service or assisted implementation; that decision remains open.

## LaunchMCP detail

**Visitor:** An individual who wants an owned, portable personal library for their knowledge.

**Offer direction:** Help capture and organize undocumented knowledge as well as existing notes, documents and references. The person can retrieve and use it, while AI tools can draw on it to assist with tasks.

**Page should cover:** the personal library and its purpose, the role of AI tools, ownership and portability, relevant limits, and a product-specific conversation request when available.

**Publication gate:** The current `launch-mcp` repository documents shared infrastructure for developers operating MCP services, not a verified finished personal-library service. Establish the actual service process, delivery model, supported connections, export/portability and ownership terms before making guarantees.

## LawyerLab detail

**Visitor:** A professional curious about AI who wants to learn through an introduction to bounded workflows.

**Offer direction:** An educational playground, not a promise that all workflows are production-ready for live work.

**Page should cover:** what the playground is for, what the visitor can explore, the importance of review, and an **Open playground** link to `/playground/`. Also offer a product-specific conversation request once the destination is approved.

**Publication gate:** Verify which workflows, guest access and sign-in requirements can be accurately described. Keep existing product-specific legal copy distinct from company policy.

## Design and metadata

Use the existing LawyerLabs company shell, responsive tokens, visible focus and accessible navigation. Do not introduce a separate ProductShell unless product-specific interactions justify it. Keep the approved homepage Decision Layer copy intact.

Give each page an accurate browser title. Before publication, verify direct-load canonical, description and social metadata in the served HTML; client-side title changes alone do not establish crawler-visible metadata.

## Evidence

- Approved company/category copy: `secondbrain/internal/strategy/lawyerlabs/lawyerlabs-homepage-copy.md`.
- LegalX research offering and pre-launch boundaries: `sites/mcp-legalx/PRODUCT.md`; broader workspace distinction: `sites/app-legalx/PRODUCT.md`.
- LaunchMCP current technical foundation: `sites/launch-mcp/README.md`.
- Shared guide source and boundary: `secondbrain/wiki/synthesis/synthesis-the-decision-layer.md`, `secondbrain/wiki/assets/decision-layer-series/`, and `secondbrain/wiki/templates/template-decision-layer-map.md`.
