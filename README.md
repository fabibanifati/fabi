# Equimeris Financial website

A simple, responsive landing page focused on equipment financing for HVAC and plumbing contractors. Built with plain HTML, CSS, JavaScript, and local image assets. No build tools or package installation are required.

## Files

- index.html — page content, metadata, and structured data
- style.css — responsive layout and visual styles
- script.js — mobile navigation and contact form handling
- assets/ — Equimeris Financial logo, contractor illustrations, and favicon
- robots.txt — basic crawler guidance

Open index.html in a browser to view the site, or publish the folder using GitHub Pages or another static host.

## Contact form

The contact form is connected to the supplied Formspree endpoint in both the HTML form action and the JavaScript submission handler. It uses a standard POST fallback and a small vanilla JavaScript fetch handler for an inline success or error message. The hidden _gotcha field is a spam honeypot.

After publishing, submit a real test from the site and confirm the request appears in the Formspree inbox.

## Before publishing

- Replace the SVG placeholders with approved HVAC and plumbing photography if available.
- Confirm business details and financing descriptions.
- Add the production domain as a canonical URL and use an absolute social preview image URL.
- Add a sitemap and a privacy policy suited to your business and form provider.
- Confirm any required financing disclosures.

Approval, availability, rates, fees, terms, and timing depend on lender review and the specific request.
