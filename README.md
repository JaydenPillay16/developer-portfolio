# Jayden Pillay | Software Engineer

I’m Jayden Pillay, a software engineer at NTT DATA in Johannesburg, South Africa. My work spans business applications, cloud systems and workflow automation.

This repository contains the source for my portfolio, including my experience, projects, skills, education, certifications, and ways to get in touch.

**Portfolio:** [jayden-pillay.co.za](https://jayden-pillay.co.za/) · **LinkedIn:** [Connect with me](https://www.linkedin.com/in/jayden-pillay-44947a261/) · **GitHub:** [JaydenPillay16](https://github.com/JaydenPillay16)

## About the portfolio

Horizon pairs deep navy and cloud white with blood orange. The opening portrait leads into interactive project illustrations, a skills explorer and a timeline of my roles at NTT DATA. Each certification sits with its issuer and opens in a larger view.

**Overpass** is my JP monogram. The navigation and footer share one inline SVG that links back to the top. On hover or keyboard focus, the top bar lifts slightly and a blood-orange highlight follows the curve of the P. It stays still with reduced motion enabled. The same mark appears in the browser tab, home screen icon and [social preview](public/social-preview.jpg).

- **[About me](https://www.jayden-pillay.co.za/#about)** follows my path from graduate intern to cloud engineering and explains why I like starting with the people who use a system.
- **[Skills](https://www.jayden-pillay.co.za/#skills)** groups 22 technologies into cloud, development, automation and DevOps. Hover briefly over a category to reveal its tools and change the symbol on the glass stack. Click, tap, Enter and Space also work.
- **[Projects](https://jayden-pillay.co.za/#projects)** covers Amazon Connect call flows, IRIS records management and AQD quality documentation.
- **[Experience](https://www.jayden-pillay.co.za/#experience)** follows my roles at NTT DATA.
- **[Education](https://www.jayden-pillay.co.za/#education)** and **[Certifications](https://www.jayden-pillay.co.za/#certifications)** cover my qualifications and professional credentials.
- **[Contact](https://www.jayden-pillay.co.za/#contact)** includes the email form and professional links.

## From the Drakensberg to orbit

**[Afterglow](src/horizon/afterglow.css)** opens at sunset above a ridge inspired by the Drakensberg. My name frames the portrait on wide screens and sits above it on phones. On wide screens, my Johannesburg location sits beside the social links. The landscape keeps its 2:1 proportions in both crops.

![Afterglow with Jayden Pillay framed by the name, mountains and sunset](docs/screenshots/afterglow.jpg)

As you scroll, the name parts and the portrait moves forward. Two layers of cloud rise at different speeds. A warm glow travels from the sunset into the clouds beside About. The light and mist follow the same scroll position, so they pause and reverse together. The project and social links stay on the page while the scenery moves behind them.

A streak of light follows a ridge between About and Projects. The copper lines open into a blue wave as the first project appears. The same paths return as a fine, mirrored engraving above the certifications.

Below Skills, the mist lifts over Johannesburg. Two SVG paths follow the visible highway bends in the photo. As the roles pass, headlights trace the road and disappear behind the trees. The [skyline and its light trails](src/horizon/Chapters.tsx) share the same crop so they stay aligned when the phone rotates.

Between Experience and Education, the orange light from the highway carries into a dim, curved horizon. As the horizon rises, a warm glow spreads from the centre, the rim brightens to gold and the clouds drift beneath it. The light peaks just above the middle of the screen and softens as the qualifications come into view. Scroll back up to dim it, or pause anywhere to hold the light in place. The effect reuses the hero’s cloud image and animates only transforms and opacity.

The sun sinks behind the cloud bank above Contact. The rays turn and fade as the clouds lift. The navigation switches to Contact as that sky reaches the top of the screen. Below the form, the light returns on the rim of Earth as southern Africa rises into view. A separate [star field](src/horizon/stars.svg) drifts behind the controls. The panorama and its highlight share a focal point on desktop, portrait phones and short landscape screens.

[CSS scroll timelines](src/horizon/journey.css) control each layer. Reversing the scroll reverses the motion. The effect needs no video, animation library or JavaScript scroll handler. Reduced motion and browsers without scroll timelines get the still compositions.

Each screen size loads five AVIF files for the full journey. The hero preloads the ridge and a single transparent cloud bank. The skyline and orbital panorama load lazily. These are image file sizes, excluding the portrait, illustrations and page code.

| Scenery | Up to 800 px | Above 800 px |
|:---|---:|---:|
| Afterglow ridge and clouds | 24,694 bytes | 77,118 bytes |
| Orbital panorama | 23,024 bytes | 58,684 bytes |
| All five backgrounds, including the hero | 75,672 bytes | 206,551 bytes |

As About enters, the sunrise expands from the left and the introduction scales up to full size. The text settles first while the cloud continues to drift. On desktop the cloud retains its original 2:1 proportions and stays within its 1774 px source width. Screens up to 800 px load a 16 KB AVIF and larger screens load a 38 KB AVIF.

## Exploring projects

When the gallery fits on screen, scrolling down holds the glass stage in place while the project descriptions slide horizontally from Connect to IRIS to AQD. Scrolling back reverses the sequence. Short screens and reduced motion skip the sticky sequence. The project tabs and native horizontal scrolling work in every layout.

The mountain light shifts from blue for Connect through teal for IRIS to a copper sunset for AQD. The colours follow the horizontal position, including when a swipe changes direction halfway through. As Skills rises over the gallery, the last project dims and recedes to 90% of its size. Tab back to a project and the overlap clears so the focused item stays visible.

Both effects use [CSS scroll timelines](src/horizon/journey.css). They add no scroll handlers or video downloads. Visitors with reduced motion get a stationary backdrop and the two sections in normal page order.

Select a project directly or use the left and right arrow keys on the tabs. Home and End select the first and last projects. The orange underline follows the horizontal scroll position. Only a direct horizontal choice realigns the page with a project, so a previous slide cannot pull you back during a fast vertical scroll. Skills keeps its expandable rows with Enter and Space.

Each project has its own glass illustration. A voice waveform represents Connect, an open folder represents IRIS and a connected set of checks represents AQD. As the section enters the viewport, the illustration rises above a shared base. Changing projects leaves the base in place. The artwork uses four lazy-loaded SVGs and stays still with reduced motion enabled.

## Liquid glass navigation

![Overpass, section links and the CV button in the desktop navigation](docs/screenshots/horizon-navigation.png)

On desktop, the selected section sits under a glass lens. Click a section or drag the lens across the bar and release to jump there. Press Escape or release outside the bar to cancel. Pressing Enter on a section link moves focus straight to the section and skips the animated page transition.

Click or tap a section link to reveal the destination through a soft smoke edge that spreads from your pointer. The glass bar stays in place. [Navigation](src/horizon/navigation.ts) measures the distance to the farthest corner, and [the transition](src/horizon/glass.css) expands a 2.6 KiB [WebP mask](src/horizon/plume.webp) over 567 ms. Scrolling, swiping or pressing a key interrupts the reveal. Links still work with reduced motion or without browser support for View Transitions.

The outer edge bends the scenery behind it while a navy tint keeps the labels readable. A narrow reflection follows the mouse. The [rim filter](src/horizon/GlassFilter.tsx) draws a small displacement map when the bar changes size. Scrolling and dragging reuse the same map. The [liquid glass navigation demo](https://github.com/pokhrelsamir/liquid_glass_navbar) inspired the edge effect.

With reduced motion enabled, the lens changes position immediately and the reflection and refraction stay off. Reduced transparency gives the bar and menu a solid navy background.

## On a phone

The opening scene adapts to the available screen height. In portrait orientation the project and social links sit below the portrait. Turning the phone sideways moves the introduction to the left and the location and social links to the right.

The glass navigation shows the current section, keeps the CV within reach and respects display cutouts. The menu opens from its button and highlights the current section with a glass inset and an orange line. Tap outside or press Escape to dismiss it. The menu uses two columns on short landscape screens. Each section has a direct link, such as [Experience](https://jayden-pillay.co.za/#experience).

The mobile menu numbers its eight sections. The page uses plain headings and a thin progress line. On desktop, a single circular cursor tightens and turns orange over controls. Text fields retain the standard text cursor.

Tap a project tab or swipe horizontally across the illustration or text to change projects. Vertical scrolling and pinch zoom stay available. Each project includes its engineering focus, a description and the technologies used.

The Skills illustration sits beside the heading on phones, leaving room for the technology names and logos below. The base, copper core and glass cover assemble as you scroll. All three layers share one lazy-loaded SVG. The selected category icon moves with the cover.

In Experience, the date and role fade up first, followed by the description and tools. The orange line fills independently and only the current timeline marker pulses. With reduced motion enabled, the full timeline stays visible and still.

Tap a certification to inspect its original artwork. The viewer opens from the bottom in portrait and places the badge beside its details in landscape. The contact form supports autofill, highlights the first invalid field and keeps a draft if sending fails.

<p>
  <img src="docs/screenshots/horizon-phone.jpg" width="24%" alt="Portrait and project links on a phone" />
  <img src="docs/screenshots/horizon-phone-menu.jpg" width="24%" alt="Glass menu with Education selected" />
  <img src="docs/screenshots/horizon-phone-projects.jpg" width="24%" alt="Amazon Connect project with a glass waveform and the contact centre technology list" />
  <img src="docs/screenshots/horizon-phone-experience.jpg" width="24%" alt="Mobile work history with the Johannesburg skyline" />
</p>

## Technology

| Technology | How it’s used |
|:---|:---|
| [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/) | Component-based interface and application code |
| [Preact](https://preactjs.com/) | React-compatible runtime for the production browser bundle |
| [Vite](https://vite.dev/) | Local development and production builds |
| CSS and SVG | Responsive layout, motion and interactive illustrations |
| [Lucide React](https://lucide.dev/) and React Icons | Interface and technology icons |
| [EmailJS](https://www.emailjs.com/) | Contact form message delivery |
| [GitHub](https://github.com/) and [Vercel](https://vercel.com/) | Source control and deployment |

The page follows native scrolling and respects reduced motion preferences. The generated cloud and city scenes are illustrative. The original portrait, CV and credential artwork are local assets.

React renders the portfolio to HTML at build time. The page includes its stylesheet so the first frame can paint before JavaScript runs. In production, [Vite](vite.config.ts) maps React imports in the browser bundle to Preact’s compatibility layer. It connects the interactive controls to the existing HTML. Development still uses React Fast Refresh, so run the browser checks against the production build before publishing.

The Education heading moves with the page while the two qualifications ease a short distance inward from opposite sides. Two fine lines draw toward the centre. On phones the qualifications stack and each reveal follows its own position in the viewport. Choosing Education from the navigation lands directly on the heading below the glass bar.

Certification badges turn gently into view and face forward on keyboard focus. A vertical line draws down between each issuer and its badges on desktop. The divider runs horizontally on smaller screens.

## Rendering and interaction costs

On a homepage visit, the glass lens and project gallery take their first measurements from ResizeObserver after layout. The browser can defer layout for distant content from Skills through Contact with `content-visibility: auto`. The parallax layers and sticky project rail stay in place. Direct links and navigation transitions use exact section sizes, including the gallery's horizontal scroll distance.

The browser chooses an 840 px portrait (45,716 bytes) or the original 1,000 px portrait (54,048 bytes) based on screen size and pixel density. The prerender step moves React’s responsive preload into the document head so the browser can discover the right image before parsing the page styles. The performance test checks that the preload and the visible portrait share a single request.

The navigation keeps one set of drag listeners as the active section changes. The project underline moves with a direct transform. The timeline updates the marker classes only when the active role changes. The contact form reads the fields on submit, loads EmailJS on demand and clears the draft only after a confirmed send.

These uncompressed sizes compare local production builds against [`74c7ea1`](https://github.com/JaydenPillay16/developer-portfolio/commit/74c7ea1). Afterglow reuses the portrait, fonts and cloud artwork. The sunset ridge also appears behind the project illustrations.

| Resource | Before | After |
|:---|---:|---:|
| HTML with styles | 112,093 bytes | 127,779 bytes |
| Main JavaScript | 276,081 bytes | 79,615 bytes |
| Initial fonts | 71,860 bytes | 44,660 bytes |

The hero preloads smaller variable-font files for Archivo and DM Sans. The full Latin files remain available for accented characters in names and messages. To regenerate the initial files with FontTools and Brotli, run the following from the project root.

```bash
pyftsubset public/fonts/archivo-latin-wght-normal.woff2 --unicodes=U+0020-007E,U+00A0,U+2010-2027 --flavor=woff2 --layout-features='*' --output-file=public/fonts/archivo-core.woff2
pyftsubset public/fonts/dm-sans-latin-wght-normal.woff2 --unicodes=U+0020-007E,U+00A0,U+2010-2027 --flavor=woff2 --layout-features='*' --output-file=public/fonts/dm-sans-core.woff2
```

## Lighthouse

### Live Afterglow results

On 1 January 2027 (UTC), Lighthouse 13.9.1 tested the [live homepage](https://www.jayden-pillay.co.za/) at [`d26429e`](https://github.com/JaydenPillay16/developer-portfolio/commit/d26429e). Each profile had six fresh loads in headless Chromium 161 with the standard mobile or desktop settings. These are local Lighthouse lab measurements against production. Google PageSpeed Insights could not complete a separate hosted run.

| Profile | Performance runs in order | Median performance | Accessibility | Best practices | SEO | Agentic browsing |
|:---|:---|---:|---:|---:|---:|---:|
| Mobile | 87, 100, 66, 100, 100, 100 | 100 | 100 | 100 | 100 | 100 |
| Desktop | 100, 95, 86, 100, 100, 100 | 100 | 100 | 100 | 100 | 100 |

All 12 loads scored 100 in the four non-performance categories and downloaded one portrait each. The last three runs on each profile scored 100 across all five categories. Earlier runs varied with load times. Mobile Largest Contentful Paint ranged from 1.20 to 5.38 seconds. The table below shows medians across all six runs per profile.

| Profile | First Contentful Paint | Largest Contentful Paint | Total Blocking Time | Cumulative Layout Shift | Speed Index |
|:---|---:|---:|---:|---:|---:|
| Mobile | 1.15 s | 1.29 s | 30 ms | 0 | 1.71 s |
| Desktop | 0.42 s | 0.52 s | 0 ms | 0.003 | 0.82 s |

Lighthouse measures page loads. The separate browser tests cover the entrance, cloud parallax, reverse scrolling, horizontal project gallery, keyboard controls and reduced motion. The live audit used the same animated page visitors see.

To repeat the live checks, run each command with a fresh browser profile.

```bash
npx lighthouse@13.9.1 https://www.jayden-pillay.co.za/ --output=html --output=json --output-path=./tests/results.local/mobile
npx lighthouse@13.9.1 https://www.jayden-pillay.co.za/ --preset=desktop --output=html --output=json --output-path=./tests/results.local/desktop
```

### Afterglow baseline

Lighthouse 13.9.1 audited the [live homepage](https://www.jayden-pillay.co.za/) at [`93244d9`](https://github.com/JaydenPillay16/developer-portfolio/commit/93244d9) with three fresh loads per profile. Mobile performance scored 76, 100 and 98. Desktop scored 100, 98 and 99. All six runs scored 100 for accessibility, best practices and SEO.

The reports flagged excess portrait pixels on mobile. A separate agentic browsing check flagged the project panels’ ARIA roles. The gallery now uses a neutral element for each tab panel and keeps the keyboard controls and slide transitions.

The first responsive build passed the agentic browsing check. One of three mobile audits showed two portrait requests during initial layout. The preload now uses width-based sizes so it can choose the image before the viewport height settles.

### Earlier PageSpeed Insights results

Google PageSpeed Insights tested [the deployed homepage](https://www.jayden-pillay.co.za/) at [`74d7299`](https://github.com/JaydenPillay16/developer-portfolio/commit/74d7299) on 29 December 2026 (UTC). These reports predate the orbital background and the glowing transition into Education. They show one initial page load per device with Lighthouse 13.9.0 and headless Chromium 159.

| Google report | Performance | Accessibility | Best Practices | SEO |
|:---|---:|---:|---:|---:|
| [Mobile](https://pagespeed.web.dev/analysis/https-www-jayden-pillay-co-za/lioz5gu03j052l1xtm2iio?form_factor=mobile) | 100 | 100 | 100 | 100 |
| [Desktop](https://pagespeed.web.dev/analysis/https-www-jayden-pillay-co-za/lioz5gu03j052l1xtm2iio?form_factor=desktop) | 100 | 100 | 100 | 100 |

| Profile | First Contentful Paint | Largest Contentful Paint | Total Blocking Time | Cumulative Layout Shift | Speed Index |
|:---|---:|---:|---:|---:|---:|
| Mobile | 0.9 s | 1.4 s | 0 ms | 0.02 | 1.7 s |
| Desktop | 0.3 s | 0.4 s | 0 ms | 0.001 | 0.8 s |

These are lab measurements. PageSpeed had no real-user data for this page. Scores vary with the device, network and test environment.

### Earlier local cross-check

Three separate runs per device against the same deployment used Lighthouse 13.7.0 in headless Chromium 156 with the standard presets and storage reset between runs. Lighthouse flagged a slower-than-expected host CPU on all three mobile runs. All six scored 100 for accessibility, best practices and SEO.

| Profile | Performance runs | Median performance | Median Largest Contentful Paint | Median Total Blocking Time | Median Cumulative Layout Shift |
|:---|:---|---:|---:|---:|---:|
| Mobile | 62, 81, 89 | 81 | 2.1 s | 700 ms | 0 |
| Desktop | 80, 100, 100 | 100 | 0.6 s | 30 ms | 0 |

The page preloads the distant cloud bank and gives the ridge image high priority for the current screen size. The project illustrations and skyline reserve space in HTML. The page measures the Experience timeline as it approaches the viewport.

The initial audits flagged insufficient contrast while the About text appeared. The reveal now starts with more legible text and retains the original upward motion. The automated accessibility score rose from 96 to 100 on both profiles.

## Run it locally

### Requirements

- Node.js and npm
- Git

### Setup

```bash
git clone https://github.com/JaydenPillay16/developer-portfolio.git
cd developer-portfolio
npm ci
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`.

### Available commands

| Command | Description |
|:---|:---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Type-checks, bundles and pre-renders the production site in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs Oxlint on the project |

### Browser checks

Run `npm run build` first. The checks use Microsoft Edge and the Playwright Core development dependency installed by `npm ci`. Each starts a local server for the production build and writes its results to the ignored `tests/results.local/` directory.

- `npm run test:navigation` checks the smoke origin and interruption, lens alignment, dragging, keyboard focus across stacked sections, reduced motion and menu behavior across screen sizes.
- `npm run test:mobile` checks navigation, project swipes and keyboard controls, technology lists, the timeline, certification viewer and contact form. EmailJS responses are simulated.
- `npm run test:performance` checks the production build on desktop and phone layouts under fourfold CPU throttling. It checks the initial JavaScript budget, font loading, overflow, runtime errors, scenery file sizes, duplicate downloads and stretched images. It samples the portrait, the light and mist between Home and About, the ridge highlight, project colours and stacking, Skills layers, highway lights, qualifications, engraving, badges, sunset and orbital flare, including reverse scrolling and reduced motion.

## Project structure

```text
public/
├── fonts/              # Locally hosted fonts including Archivo and DM Sans
└── images/             # Portrait, certification, institution, issuer, and technology artwork
src/
├── main.tsx            # React entry point
├── horizon/            # Active layout, styles, illustrations and contact logic
│   ├── mobile.css      # Phone layouts and touch controls
│   └── record.tsx      # Projects, skills, work history and credentials
└── config/             # EmailJS settings
docs/screenshots/       # Phone screenshots used in this README
scripts/prerender.mjs   # Builds the static page from the React components
tests/                  # Browser and performance checks
index.html              # Page metadata and social preview settings
```

## Contact form configuration

The contact form uses EmailJS. Its service, template, and public key are configured in `src/config/contact.ts`. Keep the EmailJS public key restricted to the portfolio’s allowed domains and configure appropriate rate limits in EmailJS. Never put private credentials in browser code.

## Deployment

The site is hosted on Vercel and connected to this GitHub repository. A push to the configured production branch triggers a deployment. The production build command is `npm run build`, and Vite outputs the site to `dist/`.

## Let’s connect

- **LinkedIn:** [linkedin.com/in/jayden-pillay-44947a261](https://www.linkedin.com/in/jayden-pillay-44947a261/)
- **GitHub:** [github.com/JaydenPillay16](https://github.com/JaydenPillay16)
- **Portfolio:** [jayden-pillay.co.za](https://jayden-pillay.co.za/)

This repository is a portfolio and demonstration of my work. It does not include a separate open-source license.
