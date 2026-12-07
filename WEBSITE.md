# SIA Technologies — Website

Read this file fully before writing any code. It defines what this site is, how it must look and behave, what goes on every page, and the order of work.

---

## What this is

The public website for SIA Technologies — a software studio that builds websites, mobile apps and AI assistants for small and mid-size businesses worldwide.

This is a **redesign**. The previous site read like a freelancer's portfolio: public prices, mixed languages, a Gmail contact address, generic feature icons. The new site must read like a company.

**Domain:** `siatechnologies.net`
**Primary goal:** a visitor lands, understands what we do, sees proof that we do it well, and contacts us.
**Single call to action across the whole site:** Get in touch.

---

## Non-negotiable rules

1. **No pricing anywhere.** No figures, no "starting from", no packages, no currency. Pricing is a conversation, not a web page. If a section feels like it needs a number, it needs a CTA instead.

2. **No invented content.** No fake testimonials, no made-up client quotes, no "50+ happy clients", no invented years of experience, no logos of companies we have not worked with. Every claim on this site must be true. Where proof does not exist yet, say less.

3. **Dark by default.** The site loads in dark mode — pure black. A light theme exists and is switchable, but dark is the identity.

4. **English only.** No Roman Urdu anywhere in the copy.

5. **Business email only.** `hello@siatechnologies.net`. Never a Gmail address.

6. **Motion is restrained.** Entrances and subtle transitions, nothing bouncing or spinning. Everything must respect `prefers-reduced-motion`.

7. **Four real projects exist.** Hoors, Nowhere, Naqsh, Zephyr. These are the case studies. Do not invent a fifth.

---

## Content audit — the existing site

The current site at `siatechpk.vercel.app` has good structure. Most of it carries over. These things must change.

### Must be removed or verified before launch

| Item | Problem | Action |
|---|---|---|
| Four client testimonials with names and titles | Quotes attributed to named people. If they were not actually given, this is a serious credibility risk — a prospect can message that business and ask. | Ask each client directly. Use only what is genuinely given, with permission. Remove the rest. Better to ship with none. |
| Payment gateway claims — PayFast on Naqsh, JazzCash on Zephyr | Listed as delivered integrations. Verify these were actually built. | If not built, remove. A client who signs because of this will expect it. |
| Hoors described as a clothing store with cart drawer | Hoors is a single landing page that sends the customer to WhatsApp. | Rewrite the case study to describe what it actually is. Landing page is a legitimate service — present it as one. |
| Project naming — "Hoors" and "Hoor" both used | Inconsistent. | Pick one spelling and use it everywhere. |
| Contact email `hello@siatech.pk` | Wrong domain. | `hello@siatechnologies.net` |
| All pricing — landing page, business website, online store ranges, both currencies | Pricing is now handled in conversation. | Remove the entire pricing page and its nav item. Replace with a CTA. |
| "4 live client stores" | Verify which of the four were actual paying clients versus portfolio builds. | Either phrase honestly or drop the count. |
| Public phone number | A personal mobile on a public page invites spam calls. | Decision: keep WhatsApp as a link without showing the number, or show it. Either is fine — decide once. |

### Carries over

Build-first guarantee, the four-step process with its real timelines, the FAQ, the services structure, and the in-house R&D section. All of it is good material — it needs the new design, not new content.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14+, App Router, TypeScript |
| Styling | Tailwind CSS |
| Motion | Framer Motion |
| Content | MDX for blog and case studies (file-based, no CMS) |
| Forms | React Hook Form + Zod, posted to a route handler |
| Email | Resend, for contact form delivery |
| Icons | Lucide React |
| Hosting | Vercel |

Server Components by default. Client Components only where interaction requires it — which for Framer Motion means marking only the animated leaf components as `"use client"`, never a whole page.

---

## Brand and theme

### Dark (default)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0B0B0B` | Page background |
| `--surface` | `#141414` | Cards, panels |
| `--surface-2` | `#1C1C1C` | Raised elements, inputs |
| `--border` | `#262626` | Hairlines |
| `--text` | `#F7F6F3` | Primary text |
| `--text-muted` | `#8A8178` | Secondary text |
| `--accent` | `#16636A` | Petrol — primary accent |
| `--accent-bright` | `#3BAEB8` | Highlights, hover, small marks |

### Light

| Token | Value |
|---|---|
| `--bg` | `#F7F6F3` |
| `--surface` | `#FFFFFF` |
| `--surface-2` | `#EFEDE8` |
| `--border` | `#E5E3DD` |
| `--text` | `#241F1B` |
| `--text-muted` | `#7C736A` |
| `--accent` | `#16636A` |
| `--accent-bright` | `#0F4A50` |

Implement as CSS custom properties on `:root` and `[data-theme="light"]`. Tailwind reads them through `theme.extend.colors`. Never hardcode a hex in a component.

### Accent discipline

Petrol appears in **three places only**: a small label above a heading, one highlighted word in a heading, and buttons or bands. Everything else is text, muted text, and borders. A page where petrol appears six times is wrong.

### Typography

- Headings: **Jost** (this is the wordmark typeface — it ties the site to the logo)
- Body: **Inter**
- Two weights only: 400 and 500. Never 600 or 700.
- Sentence case everywhere. No Title Case, no ALL CAPS except the small petrol labels, which are uppercase with wide letter-spacing at 11–12px.

Scale: hero 56–72px, section heading 36–42px, card heading 20px, body 16–17px with 1.7 line height. All fluid with `clamp()`.

### Layout

Max content width 1200px, generous vertical rhythm — 120px between sections on desktop, 72px on mobile. Whitespace is the main design device. Corner radius 12px on cards, 8px on buttons.

### Logo

Assets live in `/public/brand`. The mark is a rounded square with a V notch cut from the top edge. On dark backgrounds the upper-left region is `#3BAEB8`; on light backgrounds that same region is `#0F4A50`. The theme toggle must swap the logo variant.

---

## Pages

### 1. Home — `/`

The only page most visitors will read. It must tell the whole story.

**Hero.** Small petrol label: websites · mobile apps · AI assistants. Then one clear statement — the build-first promise is the strongest sentence this company has, so lead with it. A short supporting line about what the studio is and who it serves. Primary CTA "Get in touch", secondary "See our work". Three honest proof points beneath: no advance, four live client stores, built in days not months. No stock photography. A real project screenshot or the mark is enough.

**The build-first guarantee.** Three numbered steps — no advance, you test it live, pay when happy. This is the single most persuasive thing on the site and deserves its own full section, not a bullet in a list. No figures anywhere in it.

**What we build.** Five service cards with a one-line description each, linking through to the services page. No feature checklists on the home page — those live on `/services`.

**Selected work.** Three case studies as large cards with a real screenshot, client type, and one line on what was built.

**Labs.** A short teaser for the in-house R&D work with two or three project cards and a link to `/labs`. This is what separates the studio from a freelancer.

**How we work.** Four steps with their real durations: discovery (1–2 days), design and build (5–10 days), you test it live (2–3 days), you pay and we support (ongoing).

**Why SIA.** Three or four honest differentiators: work delivered before payment is discussed, full source code ownership on handover, six months of support after launch, direct contact with the person building it. All true, all provable.

**CTA band.** Full-width petrol block, one line, one button.

### 2. Services — `/services`

One page, anchored sections per service. For each: what it is, who it suits, what is included in plain language, the process, and a CTA. No prices, no package names, no comparison table.

Five services, in this order:

| Service | Positioning | Included |
|---|---|---|
| Business websites | Core offer | Multi-page custom build, technical SEO and schema, mobile-first, contact forms with lead routing |
| Online stores | Flagship | Custom catalogue with faceted filtering, cart and guest checkout, payment gateways, admin dashboard for inventory and orders |
| Landing pages | High conversion | Single focused page, sub-second mobile load, lead forms and WhatsApp actions, tracking pixel and analytics |
| AI assistants and chatbots | Differentiator | RAG knowledge base, on-brand chat widget, lead qualification and routing, multi-agent workflow automation |
| Mobile apps | Cross-platform | React Native for iOS and Android, push notifications and background sync, store submission support |

Close the page with the FAQ. Use the existing questions — they are good:

- Why do you build the website first without an advance?
- What happens if I don't like the finished website?
- Who owns the code and domain name?
- How long does a typical project take?
- Do you work with clients outside Pakistan?
- What happens after the website is launched?
- Do you provide hosting and domain registration?
- How do payments work once the site is live?

The payment answer must not contain figures. It explains the model — nothing is due until the site is live and approved — and directs to contact.

### 3. Work — `/work` and `/work/[slug]`

Index page: a grid of the four client projects with screenshots, client type, and the service delivered.

Each case study is an MDX file with frontmatter and this structure:

- Hero — project name, one-line summary, large screenshot
- Overview — client type, what they needed, service delivered, stack
- The challenge — what problem the business had
- What we built — actual features, written specifically
- Result — what the business can now do that it could not before
- Gallery — two to four screenshots
- Link to the live site, and to the next project

**Do not invent metrics.** No "increased sales by 40%". Describe capability, not results we cannot verify.

**Testimonials only if real.** Include a client quote on a case study only where that client actually gave it and agreed to it being published, with their real name. If there is no quote, the case study works fine without one.

| Slug | Project | Type | What it is |
|---|---|---|---|
| `naqsh` | Naqsh by Noor | Online store | Bridal and fashion jewellery storefront built around occasion-based shopping. Category browsing across necklaces and sets, earrings, rings, bangles, pendants, anklets and clutches; search; product pages with material options (Kundan, pearl, gold-plated); cart and guest checkout; admin panel for products and orders. React, Redux Toolkit, Node.js, MongoDB. |
| `zephyr` | Zephyr | Online store | Premium fragrance store. Filters by category, gender and concentration; sale tags; product pages showing top, heart and base notes with volume options; cart and checkout; admin dashboard for inventory. Sections for men, women, unisex and gift sets. React, Redux Toolkit, Node.js, MongoDB. |
| `nowhere` | Nowhere | Online store | End-to-end apparel platform. OTP-verified customer accounts, catalogue filtering, order tracking, role-based admin. React, Express, MongoDB, JWT. |
| `hoors` | Hoors | Landing page | A single conversion-focused page for a clothing line that sells through direct conversation. Curated collection display, product detail, and a direct WhatsApp action to order — no checkout, because the business does not need one. |

Live URLs where they exist: `naqshbynoor.vercel.app`, `zephyrperfume.vercel.app`.

Every technology and feature listed on a case study must have actually been built. Verify the payment gateway claims on Naqsh and Zephyr before publishing them.

### 3b. Labs — `/labs`

The in-house R&D work. This is the strongest differentiator on the whole site — most studios at this size have nothing like it, and it is the evidence behind the AI services offer.

Present as a grid of cards: project name, category label, one-paragraph description, stack tags, and links to source and demo where they exist.

| Project | Category | What it is |
|---|---|---|
| UniAssist | RAG platform | Full-stack RAG system letting students query academic documents with semantic retrieval across many document formats. FastAPI, Python, React, MongoDB. |
| Sprintlog Agent | Multi-agent system | Pipeline that inspects daily GitHub commits and diffs and reasons about the changes to produce structured end-of-day reports. Python, LangGraph, GitHub API. |
| NoChat | Conversational AI | AI assistant interface with low-latency Groq inference, prompt-based image generation, and authenticated chat history. React, Express, MongoDB, JWT. |
| AI Learning Path Recommender | Recommendation agent | Builds tailored four to six week learning roadmaps, curating videos, articles and milestones from a learner's goals and availability. React, Node.js, Groq. |
| Study Session Planner | Planning assistant | Turns exam goals into day-by-day study schedules with balanced workload and breaks. React, Node.js, Groq. |
| Assortment Dashboard | Machine learning | Retail analytics dashboard implementing market basket analysis (Apriori and FP-Growth) with association rule mining for merchandising decisions. React, FastAPI, Python. |

Frame this section honestly: these are internal research projects, not client deliverables. That framing is a strength — it says the studio builds to learn, not only to invoice.

Link to Labs from the home page and from the AI services section.

### 4. Blog — `/blog` and `/blog/[slug]`

MDX, file-based. Index with cards: title, date, reading time, one-line excerpt. Post page with a clean reading column (max 720px), styled headings, code blocks, and a CTA at the end.

Build the system and ship **two or three real posts** on topics the studio can speak to honestly — for example why a business needs a site it actually owns, what to prepare before a website project starts, or what maintenance really covers. Do not pad with filler posts.

### 5. About — `/about`

Founder-led, and honest about it. Who runs the studio, where it is based (Karachi, working worldwide), how it started, what it believes about building software. A real photo, a real name. No stock team pictures, no invented headcount.

### 6. Contact — `/contact`

Form fields: name, email, company (optional), service interested in (select), project details (textarea), how they found us (optional).

Behaviour: Zod validation, inline errors, loading state, success state, honeypot field for spam. Submits to `/api/contact`, which sends through Resend to `hello@siatechnologies.net` and returns a clean response. Never expose the API key client-side.

Beside the form: `hello@siatechnologies.net`, a WhatsApp link, response time (under 4 hours), location (Karachi, Pakistan — working worldwide), and links to GitHub and LinkedIn.

### 7. Legal — `/privacy` and `/terms`

**These are required, not optional.** Meta's app review checks for a live privacy policy and terms page before approving messaging permissions, and the outreach system depends on that approval. Write real ones covering what data the contact form collects, how it is used, how long it is kept, cookies and analytics, and contact details for data requests.

### 8. 404 — `not-found.tsx`

On brand, short, with a link home. Not a joke page.

---

## Global elements

**Header.** Logo left, nav centre or right, theme toggle, and a "Get in touch" button. Transparent over the hero, then a solid background with a hairline border once scrolled. Mobile: full-screen overlay menu, staggered link entrance.

**Footer.** Logo and one-line description, navigation columns, contact email, social links, copyright, and links to privacy and terms.

**Theme toggle.** Sun and moon icon, persists to `localStorage`, respects `prefers-color-scheme` on first visit, and applies before first paint via an inline script in the layout so there is no flash of the wrong theme.

**CTA band.** A reusable component used at the bottom of every page except contact.

---

## Motion

Framer Motion. The rule is that motion should be noticed only if it is missing.

| Element | Behaviour |
|---|---|
| Section entrance | Fade up 24px, 0.5s, `easeOut`, triggered once when 20% in view |
| Staggered lists | 0.08s between children |
| Cards on hover | Lift 4px, border brightens to petrol, 0.2s |
| Buttons | Background fill transition, subtle scale on press |
| Page transitions | Short fade, 0.3s |
| Hero | One considered entrance — heading, then subheading, then CTA, staggered |
| Mobile menu | Slide and fade, staggered links |

Wrap everything so that `prefers-reduced-motion: reduce` disables transforms and leaves opacity changes only. No parallax, no scroll-jacking, no auto-playing carousels, no counters ticking up, no typewriter effects.

---

## SEO

- Metadata API on every page: unique title, description, canonical, Open Graph and Twitter cards
- Title pattern: `Page — SIA Technologies`
- Dynamic OG images via `next/og` for case studies and blog posts
- `sitemap.ts` and `robots.ts` generated from the content files
- JSON-LD: `Organization` on the home page, `Article` on blog posts, `BreadcrumbList` on nested pages
- Semantic HTML — one `h1` per page, headings in order, `<article>`, `<nav>`, `<section>` used correctly
- Descriptive alt text on every image
- Verify no `noindex` anywhere on this site

## Performance

- Lighthouse 95+ on all four categories
- LCP under 2.5s, CLS under 0.1
- All images through `next/image` with explicit dimensions, WebP or AVIF
- Fonts through `next/font` with `display: swap`
- No layout shift on theme change
- Framer Motion imported only in client leaf components, never a whole page marked `"use client"`

## Accessibility

- WCAG AA contrast in both themes — check petrol on black carefully, `#16636A` on `#0B0B0B` is borderline for small text, so use `--accent-bright` for small coloured text
- Visible focus rings, keyboard navigable throughout, escape closes the mobile menu
- Form labels tied to inputs, errors announced
- `aria-label` on icon-only buttons

---

## Structure

```
/app
  layout.tsx                  theme script, fonts, header, footer
  page.tsx                    home
  services/page.tsx
  work/page.tsx
  work/[slug]/page.tsx
  labs/page.tsx
  blog/page.tsx
  blog/[slug]/page.tsx
  about/page.tsx
  contact/page.tsx
  privacy/page.tsx
  terms/page.tsx
  not-found.tsx
  api/contact/route.ts
  sitemap.ts
  robots.ts

/components
  /layout      Header  Footer  MobileMenu  ThemeToggle
  /ui          Button  Card  Input  Textarea  Select  Label  Badge  Container  Section
  /motion      FadeIn  Stagger  Reveal
  /sections    Hero  ServicesGrid  SelectedWork  Process  WhySia  CtaBand  Faq
  /work        WorkCard  CaseStudyHeader  Gallery
  /blog        PostCard  PostBody

/content
  /work        naqsh.mdx  zephyr.mdx  nowhere.mdx  hoors.mdx
  /labs        labs.ts (structured data, not MDX)
  /blog        *.mdx

/lib          mdx.ts  metadata.ts  validation.ts
/public/brand logo assets
```

---

## Build order

### M0 — Foundation
Next.js, TypeScript, Tailwind, fonts, both theme palettes as CSS variables, theme toggle with no flash on load, container and section primitives.

**Done when:** a blank page renders in both themes and the toggle persists across reloads.

### M1 — Layout shell
Header with scroll behaviour, mobile menu, footer, page transitions, motion primitives.

**Done when:** navigation works on desktop and mobile in both themes.

### M2 — Home
All home sections with real copy. This is where the visual language gets decided — expect to revisit M0 primitives.

**Done when:** the home page is genuinely finished, not a placeholder.

### M3 — Work and Labs
MDX pipeline, case study template, the four project files written properly, index grid, and the Labs page with its six R&D projects.

**Done when:** all four case studies read like real project write-ups and Labs is live.

### M4 — Services, About
Both pages complete with real copy and the FAQ.

### M5 — Contact and legal
Form with validation, API route, Resend delivery, success and error states, spam honeypot. Privacy and terms written properly.

**Done when:** a test submission arrives in the inbox, and both legal pages are live.

### M6 — Blog
MDX pipeline, index, post template, two or three real posts.

### M7 — SEO and polish
Metadata on every page, OG image generation, sitemap, robots, JSON-LD, 404 page, Lighthouse pass, accessibility audit, responsive check at 360 / 768 / 1440.

**Done when:** Lighthouse is 95+ across the board and every page has unique metadata.

---

## Do not

- Do not put any price, package or currency on this site.
- Do not write testimonials, client quotes, statistics or claims that are not verifiably true.
- Do not add a fifth client project.
- Do not publish a testimonial, client name or job title that was not actually given and approved.
- Do not list a technology or integration on a case study that was not actually built.
- Do not use stock photography of people, generic 3D illustrations, or gradient blobs.
- Do not add gradients, glassmorphism, glow effects or neon borders.
- Do not build a light-first site with dark bolted on.
- Do not mark a whole page `"use client"` to get Framer Motion working.
- Do not use Roman Urdu in any user-facing copy.
- Do not add a CMS, a newsletter popup, a chat widget, or a cookie banner unless asked.
- Do not skip the privacy and terms pages — Meta app review depends on them.

---

## Definition of done

Every page renders correctly in both themes at 360px, 768px and 1440px. All copy is real and true. No prices anywhere. Lighthouse 95+. The contact form delivers. Privacy and terms are live. Motion respects reduced-motion preferences. The whole site reads like a company, not a portfolio.
