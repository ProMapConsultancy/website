# Consulting Firm Website --- Development Plan

**Document purpose:** Project instructions and implementation blueprint
for building the consulting firm's static website.\
**Source of truth:** `Consulting firm website content.pdf` (13 pages,
dated 18 December 2026). The PDF is referenced by this plan but was not
found in the workspace and must be supplied before content implementation.\
**Working brand line:** **Governance, Engineered.**\
**Company name:** **ProMap** is the currently proposed name and must receive
final written approval before public launch.

------------------------------------------------------------------------

## 1. Project overview

Build a premium, responsive, static corporate website for a
government-focused advisory and consulting firm working across policy,
planning, engineering, data and governance.

The website must communicate credibility, precision, practical execution
and measurable public outcomes. Its primary audiences are:

-   State ministries and government departments
-   District administrations and Zilla Parishads
-   Municipal corporations, councils and Nagar Panchayats
-   Gram Panchayats and community institutions
-   Missions, authorities, corporations and public-sector organisations
-   Development partners and CSR foundations
-   Multinational companies and system integrators delivering government
    projects

### Core positioning

-   **Primary tagline:** Governance, Engineered.
-   **Signature line:** From the Secretariat to the Last Mile.
-   **Brand idea:** A government-first advisory firm combining
    engineering discipline, data intelligence and policy judgement.

### Main website objective

Help prospective clients understand what the firm does, why its approach
is different, what experience it brings, and how to initiate a mandate.

The primary conversion action is **Discuss a mandate**.

------------------------------------------------------------------------

## 2. Technical direction

### Recommended stack

Use a static Astro website with:

-   Astro
-   TypeScript
-   Tailwind CSS
-   Astro components and layouts for reusable page structure
-   Lucide icons (prefer Astro-compatible icon packages or inline SVG)
-   CSS transitions and restrained, purposeful client-side animation only
    where interaction requires it

Use framework islands sparingly and only for interactive components. Keep
the default rendered output as static HTML. Do not add React unless a
clear interactive requirement is introduced during implementation.

Do not add a backend, database, authentication, admin panel or CMS for
the initial release.

### Scope and release boundaries

-   Build the complete information architecture in the first release,
    with one `/practice-areas` page using anchored sections.
-   Do not implement nine separate practice detail routes unless a
    separate SEO and content requirement is approved.
-   Include **Why Clients Choose Us** as a section on the relevant
    engagement or home page; do not create an additional top-level route
    unless content volume justifies it.
-   Keep the initial release free of a CMS, blog, authentication,
    backend, cookie automation and analytics.
-   Defer contact, social, project and founder details that have not
    been approved rather than publishing placeholders.
-   Treat all figures and named credentials as unapproved until a
    documented source and release approval are available.

### Static website requirements

-   All core pages and content must be available without a server-side
    application.
-   Build output must be deployable as static files.
-   Contact/enquiry submission must use an explicitly configured
    external form service or mail integration. Do not pretend that a
    front-end-only form stores or sends enquiries.
-   Document the public form endpoint configuration and required
    environment variable names. Secrets must never be placed in frontend
    code.
-   Include consent text and a privacy notice link approved for the
    selected form provider.
-   Provide accessible success, error and loading states for the enquiry
    form. Do not publish it until the destination and end-to-end delivery
    have been tested.
-   Do not expose API keys or private credentials in frontend code.
-   Use semantic HTML, accessible controls and responsive layouts.
-   Ensure the site remains useful when animations are disabled or
    unavailable.

### SEO note

Use descriptive page titles, meta descriptions, canonical URLs when the
production domain is known, Open Graph metadata, sitemap and robots
configuration. Astro's static output should render each page as HTML at
build time, avoiding reliance on client-side rendering for primary
content and improving crawlability.

------------------------------------------------------------------------

## 3. Sitemap and navigation

Recommended top-level navigation:

1.  Home
2.  About Us
3.  Practice Areas
4.  Our Method
5.  Who We Serve
6.  Ways to Engage
7.  Contact

The Practice Areas page should present all nine practices. Individual
practice detail pages are optional and should not be created in the
initial release unless the content and SEO strategy justify the extra
routes.

### Suggested routes

-   `/`
-   `/about`
-   `/practice-areas`
-   `/practice-areas/public-policy-governance`
-   `/practice-areas/urban-planning-asset-monetisation`
-   `/practice-areas/agriculture-rural-economy`
-   `/practice-areas/tourism-destination-development`
-   `/practice-areas/lakes-water-body-rejuvenation`
-   `/practice-areas/mass-gathering-event-management`
-   `/practice-areas/data-analytics-digital-governance`
-   `/practice-areas/social-impact-assessment`
-   `/practice-areas/climate-energy-infrastructure`
-   `/our-method`
-   `/who-we-serve`
-   `/ways-to-engage`
-   `/contact`

If the initial scope needs to stay small, use one `/practice-areas` page
with anchored sections instead of nine separate detail routes.

------------------------------------------------------------------------

## 4. Page requirements and content

Use the supplied PDF as the source of truth for wording and claims.
Preserve its positioning and terminology. Do not invent clients,
projects, credentials, awards, numbers, partnerships or outcomes.

### 4.1 Home page

Recommended section order:

1.  **Hero**

    -   Headline: `Governance, Engineered.`
    -   Sub-headline:
        `We help state ministries, district administrations and local bodies turn public resources into measurable outcomes, by joining policy insight, engineering discipline and data intelligence in one team.`
    -   Primary CTA: `Discuss a mandate`
    -   Secondary CTA: `Explore our practices`
    -   Include the signature line:
        `From the Secretariat to the Last Mile.`

2.  **Proof strip** Display the following figures only after the firm
    confirms that they are approved and accurate:

    -   `30+` Joint Secretaries and Private Secretaries served
    -   `9` Practice areas
    -   `3 district` Government resources monitored
    -   `1 team` Policy, engineering, data and delivery under one roof

    **Important:** The PDF wording says "3 district Government resources
    monitored". Confirm the intended metric and final wording with the
    firm before publishing.

3.  **The problem we exist to solve** Explain that public institutions
    may have schemes, funds and ambition, but often need greater
    precision. Use the PDF's examples: a lake beautified but not
    revived, a heritage town that attracts pilgrims but not revenue, an
    idle municipal plot, and dashboards that do not answer decisions.

4.  **Our point of view** Present the five beliefs from the source:

    -   Resources are rarely missing. They are misallocated.
    -   Best practice must be translated, not transplanted.
    -   Engineering is a mindset, not a department.
    -   Data is infrastructure.
    -   Dynamics change, so advice must too.

5.  **Practice areas** Show nine concise cards linking to the Practice
    Areas page.

6.  **Closing CTA band**
    `Every district has a resource waiting for its highest use. Let us help you find it, design for it and deliver it.`

### 4.2 About Us

Include:

-   Who we are
-   Why the firm was founded
-   What we believe
-   Founder and Managing Partner profile
-   Co-founder and Managing Partner profile
-   Signature work
-   Knowledge network
-   Our team

Use the source's positioning: the firm begins with the officer, field
worker and citizen, before reaching the drawing board.

#### Founder profile content

The PDF describes the Founder and Managing Partner, Governance,
Technology and Public Systems, as a public-systems strategist and
technologist who designs solutions with government officers.

The source mentions work through Antrixum Systems, including AI-enabled
decision systems and field-data platforms for District Collector offices
and Zilla Parishads in Maharashtra.

Signature work listed in the PDF:

-   Ashadhi Wari facility management and monitoring
-   AI-enabled District Analysis Dashboard (Dash AI)
-   FPO Monitor
-   Aspirational District and Block analytics
-   Governance intelligence and AI for officers

Do not embellish these descriptions. Confirm permission to publish
project names, client references, figures and screenshots.

#### Co-founder profile

The source describes the Co-founder and Managing Partner, Engineering,
Climate and Infrastructure, as bringing experience in HVAC design,
chiller systems, data centre cooling, energy audits and industrial
utilities.

The PDF contains placeholders for the person's name and 2--3 signature
projects. Keep these as content gaps until approved details are
supplied.

#### Knowledge network and team

The PDF refers to faculty and alumni from premier Indian management
institutes, an AI team of 20+ specialists, more than 40 AI tools built
and deployed, a data science team and a management/advisory team.

Confirm all figures, institute names, collaboration descriptions and
team claims before publishing.

### 4.3 Practice Areas

Create nine clearly differentiated sections/cards. Each should contain
its title, short positioning line, overview, service list and frontier
topics.

1.  **Public Policy and Governance Reform**
    -   Policy research, drafting and regulatory impact assessment
    -   Scheme design, convergence and outcome-based guidelines
    -   Institutional strengthening, process re-engineering and capacity
        building
    -   Single-window and citizen-service redesign
    -   Programme management units for ministries and missions
2.  **Urban Planning, Design and Asset Monetisation**
    -   Urban design, public realm and placemaking strategy
    -   Municipal asset inventory, valuation and utilisation plans
    -   Asset monetisation and PPP structuring
    -   Land value capture, transit-oriented development and
        redevelopment frameworks
    -   Municipal revenue augmentation and own-source revenue reform
3.  **Agriculture and Rural Economy**
    -   FPO strengthening, monitoring and business planning
    -   Value chain and post-harvest infrastructure planning
    -   Scheme convergence and district agriculture plans
    -   Farm data systems, crop and beneficiary dashboards
    -   Natural farming, climate-resilient agriculture and water-use
        efficiency
4.  **Tourism and Destination Development**
    -   Destination master plans and tourism circuit strategy
    -   Tourism resource mapping and monetisation
    -   Visitor experience design, wayfinding and amenity planning
    -   Detailed project reports for central and state schemes
    -   Carrying capacity, sustainability and community participation
        plans
5.  **Lakes and Water Body Rejuvenation**
    -   Lake and catchment assessment, bathymetry and water quality
        studies
    -   Pollution source tracing, inflow treatment and de-silting design
    -   Constructed wetlands, bio-remediation and floating wetlands
    -   Lakefront urban design and sustainable revenue models
    -   Operations, monitoring and community stewardship frameworks
6.  **Mass Gathering and Cultural Event Resource Management**
    -   Facility mapping and gap analysis along routes and venues
    -   Resource deployment plans for water, sanitation, health, shelter
        and safety
    -   Real-time facility monitoring with field apps and dashboards
    -   Crowd flow planning and integrated command centre design
    -   Post-event audit and lessons for the next cycle
7.  **Data, Analytics and Digital Governance**
    -   Data harmonisation across departments, portals and formats
    -   District and state decision dashboards with AI-assisted analysis
    -   Scheme monitoring, ranking and early-warning systems
    -   Survey design and field data collection through mobile apps
    -   Data governance, privacy and security frameworks
8.  **Social Impact Assessment and Evaluation**
    -   Social impact assessment for land and infrastructure projects
    -   Beneficiary impact and scheme evaluation studies
    -   Baseline, mid-line and end-line surveys
    -   Third-party monitoring and concurrent evaluation
    -   Results frameworks and outcome indicators
9.  **Climate, Energy and Infrastructure Engineering**
    -   Climate action plans and carbon neutrality roadmaps
    -   Energy audits and efficiency programmes for public buildings
    -   HVAC, cooling and data centre design review
    -   Green building and heat-resilience strategies
    -   Project management consultancy for infrastructure delivery

The PDF also provides frontier topics for each practice. Use the source
PDF when adding those details; do not invent or substitute frontier
topics.

### 4.4 Our Method

Title: `Ground to Outcome: six steps, no templates`

Present the six steps in a clear visual sequence:

1.  **Read the ground** --- Visit the field, review the file and speak
    with people. Map legal, financial, social, technical and political
    dimensions.
2.  **Understand the policy** --- Trace the mandate through Acts, rules,
    government resolutions, scheme guidelines and funding windows.
3.  **Map and augment resources** --- Identify existing land, water
    bodies, buildings, data, staff and community resources; examine
    convergence, partnerships and financing.
4.  **Optimise before you build** --- Use data analysis and engineering
    models to improve existing assets before recommending new spending.
5.  **Translate best practice** --- Adapt relevant Indian and global
    practices to local law, climate, culture and budget.
6.  **Engineer, deliver and measure** --- Define specifications,
    technology and costs, support implementation and track outcomes.

Also include the PDF's differentiators: multi-domain by design,
technology as a tool, every tier of government, and solutions built for
changing conditions.

### 4.5 Who We Serve

Include these audience groups:

-   State ministries and departments
-   Missions, authorities and corporations
-   District administrations
-   Urban local bodies
-   Gram Panchayats and community institutions
-   Development partners and CSR foundations

Also mention public sector undertakings, banks, independent statutory
bodies and multinational companies delivering projects for government.

### 4.6 Ways to Engage

Present six engagement models:

1.  Strategy and policy assignment
2.  Programme management unit
3.  Technology-enabled monitoring
4.  Assessment and evaluation
5.  Project management consultancy
6.  Stuck project turnaround

Use the descriptions and "Suited to" examples in the source PDF.

### 4.7 Why Clients Choose Us

Create a comparison section using the PDF's contrasts:

-   A template carried from another state → A solution built from your
    ground reality
-   One lens, usually finance or process → Policy, engineering, data and
    field research together
-   Reports that end at submission → Support through implementation,
    with measured outcomes
-   Technology bolted on at the end → Technology designed into the
    solution from day one
-   Senior partners in the pitch, juniors on the ground → Founders who
    lead the field work themselves

Closing statement:
`We bring the depth of a large consultancy and the field speed of a start-up, with an engineer’s discipline at every step.`

### 4.8 Contact Us

CTA headline: `Bring us the problem no template could solve.`

CTA body:
`A lake that will not stay clean. An asset that earns nothing. A festival that outgrows its facilities. A scheme whose data does not add up. Tell us what is stuck, and we will tell you honestly how we would move it.`

Primary button: `Discuss a mandate`

Contact details, office address, phone number, email address and social
links are not provided in the PDF. Use clearly marked placeholders in
development and do not invent details.

------------------------------------------------------------------------

## 5. Design direction

### Overall visual character

Create a premium, institutional and contemporary consulting-firm
aesthetic. The site should feel credible to senior government officials
and corporate decision-makers.

Use a combination of:

-   Deep navy or ink blue as the main brand colour
-   White and warm off-white backgrounds
-   Restrained muted gold or teal as an accent
-   Strong editorial typography
-   Generous whitespace
-   Clear grids and alignment
-   High-quality, relevant photography
-   Simple diagrams for methodology and service delivery

The palette is a design recommendation, not a confirmed brand guideline.
Keep colours in central design tokens so they can be changed easily.

### Imagery guidance

Prefer authentic, relevant imagery such as:

-   Indian government and civic infrastructure
-   Urban public spaces and municipal assets
-   Lakes, watersheds and environmental restoration
-   Agriculture and rural value chains
-   Heritage and pilgrimage destinations
-   Field teams, surveys and infrastructure inspections
-   Data dashboards and geospatial analysis

Avoid generic handshake photographs, irrelevant foreign city imagery,
exaggerated AI visuals and images that imply unverified client
engagements.

Use properly licensed images. Do not use project photographs or
government logos without permission.

### UX expectations

-   Responsive desktop, tablet and mobile layouts
-   Sticky or clearly accessible navigation
-   Visible active navigation state
-   Clear CTA hierarchy
-   Consistent spacing and typography
-   Readable line lengths
-   Keyboard-accessible menus and forms
-   Visible focus states
-   Sufficient colour contrast
-   Reduced-motion support
-   Fast page loading and optimised images

------------------------------------------------------------------------

## 6. Reusable component plan

Build reusable components rather than duplicating page markup.

Suggested components:

-   `SiteHeader`
-   `SiteFooter`
-   `MobileNavigation`
-   `PageHero`
-   `SectionHeading`
-   `PrimaryButton`
-   `SecondaryButton`
-   `ProofStrip`
-   `PracticeAreaCard`
-   `PracticeAreaGrid`
-   `BeliefList`
-   `MethodStep`
-   `MethodTimeline`
-   `FounderProfile`
-   `ProjectHighlight`
-   `EngagementModelCard`
-   `ComparisonTable`
-   `CallToActionBand`
-   `ContactForm`
-   `Breadcrumbs` (if detail pages are used)

Use data-driven rendering for repeated practice cards, method steps,
engagement models and audience groups.

------------------------------------------------------------------------

## 7. Suggested project structure

Adapt this structure to the actual repository. Do not overwrite existing
project conventions without inspecting the repository first.

``` text
consulting-firm-website/
├── public/
│   ├── images/
│   ├── icons/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── practice-areas/
│   │   └── sections/
│   ├── data/
│   │   ├── practiceAreas.ts
│   │   ├── engagementModels.ts
│   │   ├── methodSteps.ts
│   │   └── siteContent.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── *.astro
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   └── utils/
├── .env.example
├── astro.config.mjs
├── package.json
└── README.md
```

------------------------------------------------------------------------

## 8. Content and approval checklist

The following items are incomplete or require explicit approval before
production launch:

-   Approval or replacement of the proposed firm name, plus the final domain
-   Final logo and brand identity
-   Founder name, approved biography, experience and education
-   Co-founder name, biography and signature projects
-   Years of experience
-   Prior government advisory roles
-   Awards and credentials
-   Institute names and confirmed knowledge-network relationships
-   Approval for client, department and project references
-   Approval for all numerical claims, including 30+, 3 district, 20+
    and 40+
-   Exact meaning and wording of "3 district Government resources
    monitored"
-   Contact email, phone, address and social links
-   Enquiry form destination and privacy notice
-   Image and logo permissions
-   Source PDF supplied to the implementation workspace
-   Approval record identifying each public claim, number and project reference

Do not publish bracketed placeholders or unverified claims.

### Content approval register

Maintain a private implementation checklist or spreadsheet with a status
for each public content item: **source**, **draft**, **approved**, or
**not for publication**. Only approved items may enter public page data.

------------------------------------------------------------------------

## 9. Non-functional requirements

-   Performance: optimise images, fonts, JavaScript bundles and
    animations.
-   Accessibility: target WCAG 2.2 AA practices where feasible.
-   Security: no secrets in client-side code; use HTTPS in production.
-   SEO: unique title and description per route, semantic headings,
    sitemap and social metadata.
-   Compatibility: current versions of Chrome, Edge, Firefox and Safari.
-   Maintainability: reusable components, typed content data and
    consistent naming.
-   Reliability: custom 404 page and working navigation links.
-   Privacy: enquiry forms must have an approved data-handling and
    privacy approach.
-   Quality: run a production build and preview; check keyboard navigation,
    viewport layouts, metadata, sitemap, robots.txt and direct route URLs.
-   Build guard: scan generated public output for bracketed placeholders,
    TODO markers, development-only copy and unapproved numeric claims.

------------------------------------------------------------------------

## 10. Deployment

The site must build into static assets and be deployable to a static
hosting provider or an Nginx web root.

Before deployment:

1.  Confirm the production domain.
2.  Configure HTTPS.
3.  Configure the static hosting provider to serve the generated Astro
    output and custom 404 page.
4.  Add sitemap and robots configuration.
5.  Verify metadata and social previews.
6.  Test all routes, navigation and CTA links.
7.  Test the enquiry form end-to-end.
8.  Check mobile layouts and accessibility.
9.  Confirm analytics/cookie requirements, if analytics are added.
10. Verify that no placeholder text or unapproved claims remain.

### GitHub Pages

For a GitHub Pages deployment:

1.  Set Astro's `site` value to the final origin.
2.  Set `base` only when the site is hosted from a repository subpath.
3.  Generate static output into `dist/`.
4.  Add a GitHub Actions workflow that builds and publishes `dist/`, or use
    the GitHub Pages deployment method supported by the project.
5.  Configure a custom domain and HTTPS after domain approval.
6.  Verify direct page URLs, assets, internal links and the custom 404
    page after deployment.

------------------------------------------------------------------------

## 11. Implementation workflow for the developer / GitHub Copilot

Work in small, reviewable phases. Do not generate the entire website in
one unreviewed change.

### Phase 1 --- Repository inspection and foundation

-   Inspect the existing repository and report its current structure and
    dependencies.
-   Confirm whether it is a new or existing project.
-   Set up or verify Astro, TypeScript and Tailwind CSS.
-   Establish global styles, design tokens, fonts and responsive
    breakpoints.
-   Implement the site shell, header, navigation and footer.

**Completion criteria:** The app runs locally, has a responsive shell
and has no unnecessary backend dependencies.

### Phase 2 --- Homepage

-   Implement the hero, proof strip, problem statement, point of view,
    practice cards and closing CTA.
-   Use typed data for repeated content.
-   Add responsive behaviour and accessible interactions.

**Completion criteria:** Homepage matches the content plan, all links
work and it is responsive.

### Phase 3 --- About and credibility

-   Implement company overview, beliefs, founder profiles, signature
    work, knowledge network and team.
-   Keep unconfirmed information in a clearly documented content
    placeholder file; do not display placeholders publicly.

**Completion criteria:** Approved content is represented accurately and
unsupported claims are absent.

### Phase 4 --- Practice areas

-   Implement all nine practice areas using reusable data-driven
    components.
-   Add detail routes only if included in the agreed scope.

**Completion criteria:** All nine practices are present, consistently
structured and navigable.

### Phase 5 --- Method, audiences and engagement

-   Implement the six-step method.
-   Implement Who We Serve.
-   Implement the six engagement models.
-   Implement the Why Clients Choose Us comparison.

**Completion criteria:** All content is traceable to the source document
and the page hierarchy is clear.

### Phase 6 --- Contact and production readiness

-   Implement contact details after they are supplied.
-   Integrate the approved enquiry destination.
-   Add SEO metadata, sitemap, robots file, 404 page and social
    metadata.
-   Run responsive, accessibility, link and production-build checks.

**Completion criteria:** Production build succeeds, enquiry flow is
tested and no unapproved placeholders are visible.

### Working rules

-   Before changing files, inspect the existing implementation.
-   Do not replace working code without explaining why.
-   Do not invent business facts, client names, metrics or project
    outcomes.
-   Keep content separate from layout where practical.
-   Use TypeScript types for structured content.
-   Avoid unnecessary dependencies and over-engineering.
-   After each phase, report files changed, decisions made, tests run,
    known issues and remaining work.
-   Update the project README with setup, run, build and deployment
    instructions.
-   Ask for clarification when a business fact, claim or design decision
    cannot be safely inferred.

------------------------------------------------------------------------

## 12. Definition of done

The initial website is complete when:

-   All agreed pages and sections are implemented.
-   All nine practice areas are represented.
-   All supplied content is used accurately.
-   No invented or unapproved claims are published.
-   The website is responsive and accessible.
-   Navigation, CTA links and enquiry submission work.
-   SEO basics are configured.
-   The production static build succeeds.
-   Deployment instructions are documented.
-   The README explains how to run and build the project.
-   Remaining content approvals are explicitly listed.
-   Public output contains no bracketed placeholders or TODO markers.
-   The source PDF has been reviewed and each published claim has approved
    content status.
-   GitHub Pages or the selected static host serves every route, asset,
    metadata link and custom 404 correctly.

------------------------------------------------------------------------

## 13. Source document

Use `Consulting firm website content.pdf` as the authoritative content
reference. It contains the brand positioning, homepage, About Us,
founder and team profiles, nine practice areas, six-step methodology,
engagement models, audiences, differentiators, contact CTA and proposed
firm names.

The source PDF was referenced in the plan but is not currently available
in the workspace. Supply it before page content is implemented. Do not
infer missing PDF details from this plan or any other document.

When a requirement is not covered by the source document, mark it as a
decision or content gap instead of inventing an answer.
