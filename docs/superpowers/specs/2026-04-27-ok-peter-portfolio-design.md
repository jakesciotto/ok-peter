# OK_PETER Portfolio -- Design Spec

## Overview

Rebuild Peter Yi's photography portfolio (currently on Webflow at ok-peter.webflow.io) as a lightweight Next.js App Router application. The site faithfully recreates the existing terminal/CLI aesthetic while adding a Google Drive-based photo management workflow. Deployed on Vercel.

## Pages

| Route | Description |
|---|---|
| `/` | Home -- Lottie intro animation, GSAP scramble text hero, `OK_PETER / PHOTOGRAPHY_&_Brand_DESIGN / ART_FOR_ARTISTS` |
| `/work` | Portfolio grid -- all projects listed as `C:\ARCHIVE\{name}` with cover thumbnails |
| `/work/[slug]` | Project gallery -- full photo gallery for a single project |

Contact is a footer-anchored section (not a separate route), accessible from nav on all pages via hash link.

## Design System

### Typography
- **Inconsolata** (400, 700) -- body text, navigation
- **Handjet** (400, 600, 800) -- display headings, hero text
- **Sarpanch** (400, 600, 800) -- accent text

All loaded via `next/font/google` for zero layout shift.

### Colors
- Background: `#000000`
- Text: `#FFFFFF`
- Selection: blue background, white text
- Minimal palette -- the photography is the color

### Navigation
- Top nav bar, z-index above all overlays
- `C:\EXECUTE` branding on home link
- Links: Home, Work, Contact
- Terminal/CLI styling consistent with current site

## Animations

### Lottie Intro (Home page only)
- Full-screen SVG overlay, z-index 9999
- Plays once on first visit (session-storage flag prevents replay on navigation)
- 9-second max timeout fallback -- content reveals even if animation stalls
- Fades out over 1 second to reveal page content
- Requires Peter's existing Lottie JSON file (sourced from current Webflow CDN or provided directly)

### GSAP Text Scramble
- Applied to `OK_PETER` hero text and `C:\ARCHIVE` headings
- Character set: `/\-=_NZAUSCADKRJPTH`
- Duration: 2.5 seconds
- Stagger: 0.6 seconds
- Speed: 1.2

### GSAP ScrollTrigger
- Fade-in/reveal for portfolio items entering viewport on `/work`

## Google Drive Integration

### Setup
- Google Cloud service account with read-only Drive API access
- Peter shares a root portfolio folder with the service account email
- Service account credentials stored as Vercel environment variables (never in repo)

### Folder Structure (Peter's Drive)
```
OK_PETER_PORTFOLIO/
  Cronos/
    001.jpg
    002.jpg
    003.jpg
  Shell/
    001.jpg
    002.jpg
  Crown/
    001.jpg
  ...
```

- Each subfolder = one portfolio project
- Folder name = project title (underscores replaced with spaces for display, original name used for `C:\ARCHIVE\` path styling)
- First image alphabetically = cover thumbnail on `/work`
- Project ordering on `/work` = by folder modified date, newest first
- Photo ordering within a project = alphabetical by filename

### API Layer (`lib/drive.ts`)

Three cached server functions:

1. **`getProjects()`** -- Lists subfolders in root folder. Returns `{ slug, title, coverImageId, modifiedTime }[]`. Sorted by modified date descending.
2. **`getProject(slug)`** -- Gets a single folder's metadata by matching folder name to slug.
3. **`getProjectImages(folderId)`** -- Lists image files in a folder. Returns `{ id, name, mimeType }[]`. Sorted alphabetically by filename.

All marked with `"use cache"` + `cacheLife('hours')`. Each function independently cached per the Next.js pattern that every function in the cache call chain must have its own `"use cache"` directive.

### Image Serving
- Google Drive file URLs via `https://drive.google.com/uc?id=FILE_ID` or Drive API media endpoint
- `next.config.js` `remotePatterns` allows `drive.google.com` and `lh3.googleusercontent.com`
- Next.js `<Image>` component handles responsive `srcSet`, format conversion (WebP/AVIF), and lazy loading
- Cover images and above-fold images use `priority` loading

### On-Demand Revalidation (v2)
- `/api/revalidate` route with secret token
- Not essential for v1 -- cache expiry handles freshness
- Trivial to add when needed

## Contact Section

- Footer-anchored section on all pages
- `@OK_PETER` social link
- Email mailto link
- No backend or third-party form service needed

## Technical Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Next.js App Router | Server components, image optimization, ISR, Vercel-native |
| Hosting | Vercel | Free tier, automatic deploys, Next.js-native |
| Content source | Google Drive API | Peter already uses Drive. No new services to learn. |
| Caching | `"use cache"` + `cacheLife('hours')` | Framework-level caching, hourly revalidation |
| Image optimization | Next.js `<Image>` | Built-in responsive sizing, format conversion, CDN delivery |
| Animations | GSAP + Lottie (lottie-web) | Matches existing site exactly |
| Fonts | `next/font/google` | Zero layout shift, self-hosted by Next.js |
| Styling | Tailwind CSS | Utility-first, fast to build, small bundle |

## What Peter Does

1. Shares one Google Drive folder with the service account email
2. Creates subfolders named after each project
3. Drops photos into the subfolder
4. Site updates within the cache window (hourly)

No code, no CMS, no admin panel. Just Google Drive.

## Out of Scope (v1)

- Services page
- About page
- Admin interface / CMS
- Image upload UI
- Analytics
- Blog
- E-commerce
