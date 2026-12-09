# Product demonstrations

Updated 2026-12-09. Five AIDA detail pages with fifteen visuals (three named image tabs per product; no embedded video or transcript on the site). Active site assets live in `public/product-media/<product>/*.png`. Editable HyperFrames sources remain in `media/product-demos/`; unused `.mp4` walkthrough exports and `social/` marketing assets were moved out of `public/` into gitignored `media/exports/` and `media/social/` so production `dist/` ships only active web assets.

| Product | Capture source | Evidence boundary |
| --- | --- | --- |
| LinchPin | Public LinchPin demo, existing fictional demo tenant | Workspace, matter list and workflow board; no client data or record edits |
| LegalX | https://app.legalx.ca/ | Actual full-viewport captures of the research workspace, Ontario Rule 25.06 question with PrivacyGuard set to Anonymize, and the live retrieved Rules of Civil Procedure provision with CanLII source link |
| Aliaser | https://lawyerlab.ca/playground/?workflow=docalias and public document workflow, `tests/fixtures/synthetic-redaction.pdf` | Input screen captured live from `lawyerlab.ca/playground/?workflow=docalias` with `synthetic-redaction.pdf` loaded (replacing an earlier accidental waitlist-form capture). Working copy and replacement report show the actual processed run where the email was replaced and the fictional name remained. Manual review is essential |
| LawLibraryMCP | Authored HTML workflow illustrations | Proposed service, fictional templates/clauses/contracts; not functioning application screenshots |
| Draftsperson (Beta) | Existing local DraftXSpace shared preview at port 9289 | Own fictional source note, actual protected model generation, separate unsaved review preview. Keep was not clicked; production authentication not demonstrated |

No client documents, private account captures or invented successful results appear in these assets. Full screenshots remain openable in a new tab from each product stage.

Presentation notes:
- Homepage `#products` uses five task-led product tabs above a shared compact screenshot stage, with an inline `Explore <Product> →` link to each top-level `/<slug>/` detail page.
- The `/products/` parent prefix is retired: `/products/` redirects to `/#products` and `/products/<slug>/` redirects to `/<slug>/`.
- Each product detail page uses three named workflow image tabs; only the active panel is mounted.
- Scheduling on `/setup/` remains a labelled placeholder. No production deployment or backend configuration was changed.
