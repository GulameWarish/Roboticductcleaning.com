# Phase 1: Complete Website Discovery & URL Inventory
**Website:** `https://www.roboticductcleaning.com/`  
**Business:** Shukla Enterprises / Robotic Duct Cleaning Private Limited  
**GSTIN:** `09BUBPS4962H1Z7`  
**Audit Date:** December 16, 2026  

---

## 1. Technology Stack & Rendering Architecture
- **Frontend Framework:** React `18.3.1` + React Router DOM `6.28.0` + Tailwind CSS `3.4.17`
- **Build Tool & SSG Prerenderer:** Vite `6.0.7` (`client/vite.config.js`) + custom SSR prerenderer (`client/src/entry-server.jsx`, `client/scripts/prerender.mjs`)
- **3D & UI Libraries:** `three` `0.187.0` (deferred lazy-load in `HomePage.jsx`), `lucide-react` `0.468.0`, `axios` `1.7.9`
- **Hosting & Web Server:** BigRock Apache (`client/public/.htaccess`) with `mod_rewrite`, `mod_expires`, `mod_headers`, `mod_deflate`, and `DirectorySlash Off`
- **Lead Capture & Backend Integrations:** Supabase REST (`enquiries` table via `client/src/services/supabaseLeadService.js`), Web3Forms email dispatch, and PHP JSON archive (`client/public/api/enquiries.php`)
- **Analytics & Conversion Tracking:** None detected in `client/index.html` or `client/src/` (no GA4 `G-*` tag, no `gtag`, no click/form conversion events).

---

## 2. Complete URL Inventory by Page Type

### A. Core & Utility Pages (12 URLs)
| URL | Component | In `sitemap.xml` | Prerendered HTML |
|---|---|---|---|
| `/` | `HomePage.jsx` | Yes | Yes |
| `/about` | `AboutPage.jsx` | Yes | Yes |
| `/services` | `ServicesPage.jsx` | Yes | Yes |
| `/hvac-cleaning` | `HVACDivisionPage.jsx` | Yes | Yes |
| `/kitchen-exhaust-cleaning` | `KitchenDivisionPage.jsx` | Yes | Yes |
| `/industries` | `IndustriesPage.jsx` | Yes | Yes |
| `/projects` | `ProjectsPage.jsx` | Yes | Yes |
| `/corporate-solutions` | `CorporateSolutionsPage.jsx` | Yes | Yes |
| `/process` | `ProcessPage.jsx` | Yes | Yes |
| `/locations` | `LocationsPage.jsx` | Yes | Yes |
| `/contact` | `ContactPage.jsx` | Yes | Yes |
| `/privacy-policy` | `PrivacyPolicyPage.jsx` | Yes | Yes |
| `/terms-and-conditions` | `TermsPage.jsx` | Yes | Yes |
| `/blog` | `BlogsPage.jsx` | **No** | **No** |

*(Total Core/Utility routes: 14 routes; 13 in `sitemap.xml`, `/blog` missing from `sitemap.xml`)*

### B. Service Detail Pages (`servicesData.js` — 13 Slugs)
| URL | In `sitemap.xml` | Prerendered HTML |
|---|---|---|
| `/services/commercial-hvac-duct-cleaning` | Yes | Yes |
| `/services/robotic-duct-cleaning` | Yes | Yes |
| `/services/commercial-kitchen-exhaust-cleaning` | Yes | Yes |
| `/services/industrial-duct-cleaning` | Yes | Yes |
| `/services/industrial-sludge-cleaning` | Yes | Yes |
| `/services/industrial-chimney-cleaning` | Yes | Yes |
| `/services/air-balancing-iaq-testing` | Yes | Yes |
| `/services/ozone-uvc-sanitization` | Yes | Yes |
| `/services/odor-removal-disinfection` | Yes | Yes |
| `/services/pipeline-cleaning-services` | **No** | **No** |
| `/services/chiller-water-cleaning-services` | **No** | **No** |
| `/services/hospital-duct-cleaning` | **No** | **No** |
| `/services/hotel-kitchen-exhaust-cleaning` | **No** | **No** |

### C. City & Service-City SEO Landing Pages (`seoCitiesData.js` — 23 Slugs)
- **City Pages (17):** `/duct-cleaning-delhi`, `/duct-cleaning-noida`, `/duct-cleaning-gurgaon`, `/duct-cleaning-ghaziabad`, `/duct-cleaning-lucknow`, `/duct-cleaning-patna`, `/duct-cleaning-mumbai`, `/duct-cleaning-pune`, `/duct-cleaning-hyderabad`, `/duct-cleaning-bangalore`, `/duct-cleaning-chennai`, `/duct-cleaning-kolkata`, `/duct-cleaning-ahmedabad`, `/duct-cleaning-surat`, `/duct-cleaning-jaipur`, `/duct-cleaning-indore`, `/duct-cleaning-kochi` — **All 17 in `sitemap.xml` & prerendered.**
- **Service-City Pages (6):** `/hvac-duct-cleaning-delhi`, `/commercial-duct-cleaning-noida`, `/industrial-duct-cleaning-mumbai`, `/ac-duct-cleaning-lucknow`, `/residential-duct-cleaning-delhi`, `/robotic-duct-cleaning-hyderabad` — **All 6 in `sitemap.xml` & prerendered.**

### D. Legacy `/locations/*` Redirects (`.htaccess` — 12 Rules)
- `301` `/locations/delhi-ncr` -> `/duct-cleaning-delhi`
- `301` `/locations/bengaluru` -> `/duct-cleaning-bangalore`
- `301` `/locations/{mumbai,hyderabad,pune,chennai,ahmedabad,kolkata,lucknow,kochi}` -> `/duct-cleaning-$1`
- `301` `/locations/{baddi,goa}` -> `/locations`

---

## 3. Crawl, Index & Rendering Files Observed
- **`sitemap.xml`:** 45 URLs, all returning `HTTP 200` on `https://www.roboticductcleaning.com/...`.
- **`robots.txt`:** `User-agent: *`, `Allow: /`, `Sitemap: https://www.roboticductcleaning.com/sitemap.xml`.
- **`llms.txt`:** Present (`HTTP 200`, `1,975` bytes) with `#` H1 and markdown links.
- **Header & Footer Navigation:** Real `<Link to="...">` (`<a href="...">`) anchors; Footer includes registered HQ address, Delhi & Kochi offices, phone `+91 88969 21318`, email `sales@shuklaenterprises.in`, `GSTIN: 09BUBPS4962H1Z7`, Privacy Policy, and Terms links.
