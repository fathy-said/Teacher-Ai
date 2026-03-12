# 🎓 Teacher AI — منصة التعلّم الذكي

**An AI-powered educational dashboard that allows students to select subjects and interact with an intelligent teacher interface.**  
Built with a modern Next.js App Router architecture, a fully custom design system, and a focus on bilingual (Arabic/English) RTL-first UI.

---

## 📖 Project Overview

**Teacher AI** is an interactive learning platform designed for Arabic-speaking students. The application provides:

- **Landing page** — A welcoming entry point with a gradient CTA that routes users to authentication.
- **Authentication system** — Cookie-based session management with server-side route protection, Zod schema validation, and animated form feedback.
- **Dashboard** — A personalized subject-selection hub displaying a grid of academic subjects (Sciences, Mathematics, Arabic, English, Islamic Studies, Life Skills), each represented by an animated, color-coded card.
- **Layout system** — A responsive shell featuring a sticky header, a collapsible sidebar (with mobile overlay), and animated decorative background icons.
- **Dark / Light mode** — System-aware theme switching via `next-themes`, with fully adapted color palettes for both themes, resolved at the CSS variable level.
- **404 page** — A branded, glassmorphism-styled not-found page consistent with the overall design language.

The entire UI is written in Arabic (RTL layout), leveraging the **Readex Pro** Google Font which supports both Arabic and Latin scripts, ensuring typographic consistency across all content.

---

## 🛠 Tech Stack

| Technology | Version | Why It Was Chosen |
|---|---|---|
| **Next.js** (App Router) | 16.x | Server Components, nested layouts, Server Actions, file-based routing, and built-in image/font optimization. |
| **React** | 19.x | Latest stable React with concurrent features and improved hydration. |
| **TypeScript** | 5.x | Type safety across the entire codebase — components, actions, and validation schemas are all fully typed. |
| **Tailwind CSS** | 3.4.x | Utility-first styling with a custom design system extended via `tailwind.config.js`. Chosen over CSS Modules for composability and rapid iteration. |
| **shadcn/ui** | 4.x | Accessible, unstyled Radix UI primitives composed into `Button`, `Input`, `Form`, `Card`, and `Label` components. Provides a11y compliance out of the box, with full styling control retained in Tailwind. |
| **Radix UI** | 1.x | Low-level, headless primitives (Label, Slot) underpinning shadcn/ui components. |
| **Framer Motion** | 12.x | Declarative, physics-based animations. Used on the login form entry (fade/slide in), logo scale spring, and animated error banners with `AnimatePresence`. |
| **Zod** | 4.x | Schema-first form validation. Schemas are defined once (`auth.schema.ts`) and shared between the client (via `react-hook-form` resolver) and the Server Action. |
| **React Hook Form** | 7.x | Performant, uncontrolled form management. Paired with `@hookform/resolvers/zod` for seamless Zod integration. |
| **Zustand** | 5.x | Minimal global state management for the sidebar open/close state. Avoids prop-drilling without the boilerplate of Redux. |
| **next-themes** | 0.4.x | System-aware dark/light theme management with zero flash on load (`suppressHydrationWarning` on `<html>`). |
| **Lucide React** | 0.577.x | Consistent, tree-shakable SVG icon set. Used for navigation, form field icons, and action buttons. |
| **tailwind-merge** + **clsx** | Latest | `cn()` utility for safe Tailwind class merging without conflicts. |
| **tailwindcss-animate** | 1.0.x | CSS animation utilities (used for `animate-in`, `fade-in`, `zoom-in` on the 404 page). |

---

## 📁 Folder Structure

```
my-app/
├── public/                         # Static assets
├── src/
│   ├── actions/
│   │   └── auth.ts                 # Server Actions: loginAction, logoutAction
│   │
│   ├── app/                        # Next.js App Router
│   │   ├── layout.tsx              # Root layout (ThemeProvider, Readex Pro font, RTL html)
│   │   ├── page.tsx                # Landing page (/)
│   │   ├── not-found.tsx           # Custom 404 page
│   │   ├── globals.css             # Global styles, CSS variables, keyframe animations
│   │   │
│   │   ├── (auth)/                 # Route group — no shared layout segment
│   │   │   ├── login/
│   │   │   │   └── page.tsx        # Login page — redirects to /dashboard if authenticated
│   │   │   └── singup/             # Signup route (reserved, currently empty)
│   │   │
│   │   └── dashboard/
│   │       ├── layout.tsx          # Dashboard layout — auth guard + Sidebar + Header + BackgroundDecorations
│   │       └── page.tsx            # Dashboard page — HeroSection + SubjectsGrid
│   │
│   ├── assets/
│   │   ├── icons/                  # Inline React SVG components (exported as TSX)
│   │   │   ├── icon-Logo.tsx
│   │   │   ├── icon-Rocket.tsx
│   │   │   ├── icon-Rocket-btn.tsx
│   │   │   ├── icon-Book.tsx
│   │   │   ├── icon-Heart.tsx
│   │   │   ├── icon-Star.tsx
│   │   │   ├── icon-Pencil.tsx
│   │   │   ├── icon-GraduationCap.tsx
│   │   │   └── icon-symbols.tsx
│   │   ├── iamges/                 # Raster images
│   │   └── svg/                   # Raw SVG files
│   │
│   ├── components/
│   │   ├── auth/
│   │   │   └── login-form.tsx      # Client component: form, validation, animation, server action call
│   │   │
│   │   ├── dashboard/
│   │   │   ├── hero-section.tsx    # Animated hero with logo and welcome text
│   │   │   ├── subjects-grid.tsx   # Subject list with responsive grid layout
│   │   │   └── subject-card.tsx    # Color-variant card with hover effects and dark mode styles
│   │   │
│   │   ├── layout/
│   │   │   ├── header.tsx          # Sticky header: menu toggle, logo, theme toggle, history action
│   │   │   ├── sidebar.tsx         # Collapsible sidebar with nav links, route-aware active states, logout
│   │   │   └── background-decorations.tsx  # Absolute-positioned animated SVG icons (decorative)
│   │   │
│   │   ├── theme/
│   │   │   ├── theme-provider.tsx  # Thin wrapper around NextThemesProvider
│   │   │   └── theme-toggle.tsx    # Sun/Moon icon button with hydration-safe mounting
│   │   │
│   │   └── ui/                    # shadcn/ui generated primitives
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── form.tsx
│   │       ├── input.tsx
│   │       └── label.tsx
│   │
│   ├── lib/
│   │   ├── utils.ts                # cn() helper (clsx + tailwind-merge)
│   │   └── validation/
│   │       └── auth.schema.ts      # Zod schema for login form + inferred TypeScript types
│   │
│   └── store/
│       └── useSidebarStore.ts      # Zustand store: isOpen, toggle, open, close
│
├── components.json                 # shadcn/ui configuration
├── tailwind.config.js              # Custom design tokens (light/dark palettes, fonts, border-radius)
├── next.config.ts                  # Next.js configuration
├── tsconfig.json                   # TypeScript path aliases (@/...)
└── package.json
```

---

## 🔐 Authentication Flow

The application uses a **cookie-based session pattern** implemented entirely with Next.js Server Actions and native `next/headers` cookies — no external auth library.

```
User visits /login
        │
        ▼
LoginPage (Server Component)
  → Reads auth_token cookie via cookies()
  → If token exists → redirect("/dashboard")
  → Otherwise → render <LoginForm />
        │
        ▼
LoginForm (Client Component)
  → React Hook Form + Zod resolver handles client-side validation
  → On submit → calls loginAction(data) [Server Action]
        │
        ▼
loginAction (Server Action — src/actions/auth.ts)
  → Re-validates data with Zod (server-side guard)
  → Simulates async auth delay (1.5s)
  → On success → sets httpOnly auth_token cookie (7-day expiry)
  → Returns { success: true | false, message }
        │
        ▼
LoginForm
  → On success → window.location.href = "/dashboard" (after 1.5s UI feedback)
  → On failure → displays animated server error banner via AnimatePresence
        │
        ▼
DashboardLayout (Server Component)
  → Reads auth_token cookie on every dashboard route render
  → If missing → redirect("/login")   ← server-side route guard
```

**Logout** is equally simple: `logoutAction()` (a Server Action) deletes the `auth_token` cookie. It is called from the `Sidebar` component and followed by a client-side `router.push("/login")`.

> **Note:** The current `loginAction` uses a dummy token (`"dummy-auth-token-123"`). In production, this should be replaced with a real credential verification step and a securely-signed JWT or session token.

---

## 🎨 UI System & Design Approach

### Design Language

The application follows a **soft purple & pink** colour identity with a clean, friendly, educational aesthetic — inspired by modern EdTech products. All UI decisions are aimed at being approachable for younger students while remaining visually polished.

### Custom Design Tokens

A dual-mode colour palette is defined directly in `tailwind.config.js` under the `light` and `dark` namespaces:

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `bg` | `#f5f0ff` | `#0f172a` | Page/app background |
| `card` | `#ffffff` | `#141f39` | Card & sidebar surface |
| `textPrimary` | `#3e256b` | `#f5f0ff` | Headlines & primary text |
| `textSecondary` | `#5531a8` | `#c1a3ff` | Subtitles & supporting text |
| `purple` | `#6948b8` | `#b656c0` | Brand accent, CTAs |
| `pink` | `#dc64c9` | — | Accent & hover states |
| `inputBg` | `#f6f2ff` | `#2a1b54` | Form field backgrounds |
| `blobPurple` | `#c1a3ff` | `#372365` | Decorative gradient blobs |
| `blobPink` | `#ffc8f3` | `#6c2859` | Decorative gradient blobs |
| `divider` | `#e0d4f5` | `#372365` | Borders & separators |

### Typography

- **Readex Pro** (Google Fonts) — Primary typeface. Supports both Arabic and Latin scripts, with weights 300–700. Applied globally via Next.js `next/font/google` on the root `<html>` element.
- **Baloo 2** (Google Fonts) — Used selectively in the `Header` component for the "Teacher Ai" brand logotype.

### Dark Mode

- Managed by `next-themes` with `attribute="class"` and `defaultTheme="light"`.
- The `<html>` tag receives `dark` or `light` class; all component styles respond via Tailwind's `dark:` prefix.
- Theme is toggled via the `ThemeToggle` component, which uses a mounted guard to prevent hydration mismatch (`suppressHydrationWarning` on `<html>`).

### Animation System

| Animation | Mechanism | Usage |
|---|---|---|
| Page entry | Framer Motion `initial/animate` + custom easing `[0.16, 1, 0.3, 1]` | Login form card slide-in |
| Logo scale | Framer Motion spring (`stiffness: 200, damping: 20`) | Logo on login form |
| Button press | Framer Motion `whileTap: { scale: 0.98 }` | Submit button |
| Error banner | Framer Motion `AnimatePresence` + height animation | Server error messages |
| Emoji wave | CSS `@keyframes wave` | 👋 emoji on login greeting |
| Floating icons | CSS `@keyframes float / float-reverse` + staggered delays | Background decorations on all pages |
| Card hover | Tailwind `hover:-translate-y-1` + `hover:shadow-lg` | Subject cards on dashboard |

### Background Decorations

All pages use layered, non-interactive decorative elements:

- **Gaussian blur blobs** (purple & pink gradients) — absolute-positioned, full-bleed, `pointer-events-none`.
- **Dot grid pattern** — subtle `radial-gradient` repeating background at 3% opacity (light) / 10% opacity (dark).
- **Floating SVG icons** — custom inline React SVG components (Rocket, Book, Star, Heart, Pencil, GraduationCap) with CSS `float` / `float-reverse` animations and staggered delays.

---

## 🚀 Running the Project Locally

### Prerequisites

- **Node.js** ≥ 18.x
- **Yarn** (recommended) or npm

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd fatoora/my-app

# 2. Install dependencies
yarn install
# or
npm install
```

### Development Server

```bash
yarn dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
yarn build
yarn start
# or
npm run build
npm run start
```

### Linting

```bash
yarn lint
# or
npm run lint
```

---

## 🗺 Pages & Routes

| Route | Type | Description |
|---|---|---|
| `/` | Server Component | Landing page with logo and CTA → `/login` |
| `/login` | Server Component | Login page; redirects to `/dashboard` if already authenticated |
| `/dashboard` | Server Component | Subject selection dashboard (auth-guarded) |
| `*` (any unknown) | Server Component | Custom 404 page |

> **Signup (`/singup`)** route group directory exists but is currently a placeholder with no page implementation.

---

## 🔧 Configuration Files

| File | Purpose |
|---|---|
| `tailwind.config.js` | Custom colour tokens, border-radius scale, dark mode class strategy, `tailwindcss-animate` plugin |
| `components.json` | shadcn/ui CLI config — style (`radix-nova`), RSC enabled, path aliases, icon library (`lucide`) |
| `tsconfig.json` | TypeScript config with `@/` path alias resolving to `./src` |
| `next.config.ts` | Next.js config (currently default; extend for image domains, redirects, etc.) |
| `postcss.config.mjs` | PostCSS config for Tailwind CSS processing |

---

## 📌 Notes for Contributors

- All UI text is in **Arabic** and the layout is **RTL** (`dir="rtl"` on `<html>` and individual form elements).
- Server Actions are co-located in `src/actions/` and use the `"use server"` directive.
- Client Components are explicitly marked with `"use client"` only when browser APIs or React hooks are needed — the rest are Server Components by default.
- The `cn()` utility (`src/lib/utils.ts`) should always be used for conditional or merged Tailwind class strings.
- SVG assets are React components (`src/assets/icons/`) to allow full Tailwind/className control and avoid extra network requests.
- Zustand store (`useSidebarStore`) should remain the single source of truth for sidebar state; avoid local state duplication.
