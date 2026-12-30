# Product screenshot guide and image register

This guide is the source of truth for where portfolio screenshots belong and how each case-study page references them. Every project has its own folder under `assets/images/projects/`.

## Folder structure

```text
assets/images/projects/
├── embedded-finance/
├── multi-lender/
├── loan-automation/
├── onboarding-optimization/
├── task-management/
├── sme-credit-assistant/
├── osl-reconciliation/
├── rfp-automation/
└── work-permit-automation/
```

The folders are created in this package. `.gitkeep` files keep empty folders visible in GitHub until you upload real screenshots.

## Screenshot-to-page register

| Case-study page | Screenshot filename | Intended section / content | Current status |
|---|---|---|---|
| `projects/embedded-finance.html` | `embedded-finance-widget.png` | Embedded finance widget | Placeholder until uploaded |
| `projects/embedded-finance.html` | `loan-application.png` | Customer loan application journey | Placeholder until uploaded |
| `projects/embedded-finance.html` | `loan-offer.png` | Loan offer experience | Placeholder until uploaded |
| `projects/embedded-finance.html` | `headless-api.png` | Headless API / partner integration | Placeholder until uploaded |
| `projects/multi-lender.html` | `lender-dashboard.png` | Lender / funding operations view | Optional; add when available |
| `projects/Loan-Automation.html` | `loan-workflow.png` | Loan automation workflow | Optional; add when available |
| `projects/onboarding.html` | `onboarding-redesign-screen.jpeg` | Redesigned onboarding screen | Included in package |
| `projects/onboarding.html` | `onboarding-dashboard.png` | Onboarding funnel / performance dashboard | Placeholder until uploaded |
| `projects/task-management.html` | `dashboard.png` | Main task overview / operational dashboard | Placeholder until uploaded |
| `projects/task-management.html` | `task-assignment.png` | Assignment, ownership or task detail view | Placeholder until uploaded |
| `projects/task-management.html` | `workflow-board.png` | Workflow status, progress or team visibility | Placeholder until uploaded |
| `projects/sme-credit-assistant.html` | `plugin-entry.png` | Assistant entry point / product introduction | Placeholder until uploaded |
| `projects/sme-credit-assistant.html` | `document-checklist.png` | Document completeness / checklist output | Placeholder until uploaded |
| `projects/sme-credit-assistant.html` | `analysis-output.png` | Example analysis with synthetic or redacted data | Placeholder until uploaded |
| `projects/sme-credit-assistant.html` | `draft-credit-memo.png` | Draft memo structure with no real borrower details | Placeholder until uploaded |
| `projects/osldigital_ledger revamp.html` | `reconciliation-dashboard.png` | Reconciliation / ledger view | Optional; add when available |
| `projects/ai-rfp-automation.html` | `rfp-workflow.png` | RFP automation workflow | Optional; add when available |
| `projects/workpermit_automation.html` | `work-permit-workflow.png` | Work permit automation workflow | Optional; add when available |
| Homepage Project VOE card | `project-overview.png` | Project VOE programme overview / transformation dashboard | Optional; add when available |
| Homepage AML/CFT card | `blacklist-screening.png` | AML/CFT blacklist screening workflow (use synthetic data) | Under development; add only when approved |

All filenames above belong inside the matching project folder, for example `assets/images/projects/embedded-finance/embedded-finance-widget.png`. Suggested filenames can be changed, but the corresponding HTML reference must then be updated to match exactly.

## How image placement works

Uploading an image into a folder does not automatically display it on a webpage. The relevant HTML page must reference the exact image path. Since case-study pages are inside `projects/`, use `../assets/images/projects/<project-folder>/<filename>`. Example:

```html
<figure>
  <img src="../assets/images/projects/task-management/dashboard.png"
       alt="Task management dashboard showing the operational work overview"
       loading="lazy">
  <figcaption>Operational task overview and work visibility.</figcaption>
</figure>
```

For the embedded finance and onboarding pages, missing screenshots are represented by labelled placeholders rather than broken image links. Once you upload the matching image, we will replace the placeholder with an `<img>` element referencing its exact path. The onboarding redesign JPEG already included in this package is referenced from its correct project folder.

## Screenshot preparation and confidentiality

- Prefer PNG for product UI; use JPG/WebP for photographic imagery.
- Crop to the relevant interface area and keep a consistent visual scale within a gallery.
- Irreversibly redact borrower/customer names, account numbers, phone numbers, email addresses, balances, credentials, tokens, internal URLs and confidential partner information. Use synthetic/demo data wherever possible.
- Do not upload confidential company, customer or borrower information.
- Use clear lowercase filenames; avoid names such as `Screenshot 2026-12-29 at 10.32.11.png`.

## Uploading screenshots through GitHub.com

1. Open the repository and select the `portfolio-phase2` branch.
2. Navigate to `assets/images/projects/` and open the relevant project folder.
3. Select **Add file → Upload files**.
4. Upload the screenshot using the filename in this register.
5. Commit to `portfolio-phase2`, not `main`.
6. We will then replace the corresponding placeholder in the relevant case-study page.

## Other assets

- The homepage portrait remains at `assets/images/olatayo-jetawo.webp`. Do not rename or move it.
- Upload your résumé to `assets/docs/Olatayo_Jetawo_Resume.pdf`; the homepage download links point to this exact filename.
- The AI SME Credit Assistant is a private ChatGPT plugin. Do not add an invented public access URL; a share link can be added if one becomes available.
