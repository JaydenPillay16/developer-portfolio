# Jayden Pillay | Software Engineer

I’m a software engineer at NTT DATA, based in Johannesburg, South Africa. I build and support cloud solutions, enterprise applications, and automation workflows, with experience across AWS, Amazon Connect, Terraform, CI/CD, and Microsoft Power Platform.

This repository contains the source for my portfolio, including my experience, projects, skills, education, certifications, and ways to get in touch.

**Portfolio:** [jayden-pillay.co.za](https://jayden-pillay.co.za/) · **LinkedIn:** [Connect with me](https://www.linkedin.com/in/jayden-pillay-44947a261/) · **GitHub:** [JaydenPillay16](https://github.com/JaydenPillay16)

## About the portfolio

Horizon pairs deep navy and cloud white with blood orange. The opening portrait leads into interactive project illustrations, a skills explorer and a timeline of my roles at NTT DATA. Each certification sits with its issuer and opens in a larger view.

- **About:** My background and approach to engineering.
- **Skills:** Languages, cloud services, platforms, and tools.
- **Experience:** A timeline of my professional work.
- **Projects:** Selected technical work and systems.
- **Education and certifications:** My academic background and professional development.
- **Contact:** An EmailJS form and professional links.

## On a phone

The opening scene adapts to the available screen height. In portrait, the skyline frames my name and portrait above a row of project and social links. Turning the phone sideways moves the portrait beside the introduction.

The glass navigation shows the current section, keeps the CV within reach and respects display cutouts. The section menu uses two columns on short screens. Each section has a direct link, such as [Experience](https://jayden-pillay.co.za/#experience).

The mobile menu numbers its eight sections. The page uses plain headings and a thin progress line. On desktop, a single circular cursor tightens and turns orange over controls. Text fields retain the standard text cursor.

Tap a client or swipe horizontally across the project illustration or text to change projects. Vertical scrolling and pinch zoom stay available. Each project includes its engineering focus, a description and the technologies used.

In Experience, the orange line fills as each role comes into view. Only the current timeline marker pulses. With reduced motion enabled, the full timeline stays visible and still.

## Technology

| Technology | How it’s used |
|:---|:---|
| [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/) | Component-based interface and application code |
| [Vite](https://vite.dev/) | Local development and production builds |
| CSS and SVG | Responsive layout, motion and interactive illustrations |
| [Lucide React](https://lucide.dev/) and React Icons | Interface and technology icons |
| [EmailJS](https://www.emailjs.com/) | Contact form message delivery |
| [GitHub](https://github.com/) and [Vercel](https://vercel.com/) | Source control and deployment |

The page follows native scrolling and respects reduced motion preferences. The generated cloud and city scenes are illustrative. The original portrait, CV and credential artwork are local assets.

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
| `npm run build` | Type-checks and builds the production site in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs Oxlint on the project |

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
└── components/config/  # EmailJS settings
previews/               # Design gallery, local review scripts and HTML exporter
index.html              # Page metadata and social preview settings
```

## Contact form configuration

The contact form uses EmailJS. Its service, template, and public key are configured in `src/components/config/contact.ts`. Keep the EmailJS public key restricted to the portfolio’s allowed domains and configure appropriate rate limits in EmailJS. Never put private credentials in browser code.

## Deployment

The site is hosted on Vercel and connected to this GitHub repository. A push to the configured production branch triggers a deployment. The production build command is `npm run build`, and Vite outputs the site to `dist/`.

## Let’s connect

- **LinkedIn:** [linkedin.com/in/jayden-pillay-44947a261](https://www.linkedin.com/in/jayden-pillay-44947a261/)
- **GitHub:** [github.com/JaydenPillay16](https://github.com/JaydenPillay16)
- **Portfolio:** [jayden-pillay.co.za](https://jayden-pillay.co.za/)

This repository is a portfolio and demonstration of my work. It does not include a separate open-source license.
