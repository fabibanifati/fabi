# Equimeris Financial website

A responsive static website for HVAC and plumbing contractors considering equipment purchases, loans, and leases. It uses plain HTML, CSS, JavaScript, and local image assets. No build tools or package installation are required.

## Files

- index.html — home page, contact form, LendTrack application embed, and structured data
- guides.html — guide library and topic index
- financing-options.html — cash, purchase financing, leases, vendor programs, lines of credit, and SBA routes
- lease-vs-buy.html — ownership, cash flow, and end-of-term comparison
- compare-offers.html — total-cost and contract review checklist
- application-guide.html — preparation checklist and application process
- hvac-plumbing-equipment.html — HVAC, plumbing, drain, vehicle, and field equipment examples
- equipment-tax-questions.html — general tax and accounting considerations, with IRS resources
- style.css — responsive layout and visual styles for all pages
- script.js — mobile navigation and contact form handling
- assets/ — Equimeris Financial logo, contractor illustrations, and favicon
- robots.txt — basic crawler guidance

Open index.html in a browser to view the site, or publish the folder using GitHub Pages or another static host.

## Contact form

The contact form is connected to the supplied Formspree endpoint in both the HTML form action and the JavaScript submission handler. It uses a standard POST fallback and a small vanilla JavaScript fetch handler for an inline success or error message. The hidden _gotcha field is a spam honeypot. A separate LendTrack application loads from the third-party embed script in the homepage application section.

After publishing, confirm the Formspree endpoint is active and that requests arrive in the intended inbox. Also confirm the LendTrack application loads from lendtrack.ai.

## Before publishing

- Confirm that the financing descriptions accurately reflect the programs available to your customers.
- Confirm business details, privacy language, and any required financing disclosures.
- Add the production domain as a canonical URL and use an absolute social preview image URL.
- Add a sitemap and a privacy policy suited to your business and form provider.
- Tax, lender-program, and legal rules can change. Review linked primary sources and have qualified advisers review the guidance before publication.

Approval, availability, rates, fees, terms, and timing depend on lender review and the specific request.
