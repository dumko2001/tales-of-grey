# Tales of Grey - Development Guidelines

> **Philosophy:** Centralize basics, Compose complexities, Animate responsibly.

This document serves as the single source of truth for all development principles, best practices, and design standards for the Tales of Grey website.

---

## Table of Contents

1. [Design System Principles](#1-design-system-principles)
2. [Component Strategy](#2-component-strategy)
3. [Animation Guidelines](#3-animation-guidelines)
4. [Developer Experience](#4-developer-experience)
5. [Web Interface Guidelines](#5-web-interface-guidelines)
6. [React Optimization](#6-react-optimization)
7. [Performance & Accessibility](#7-performance--accessibility)
8. [Security Fundamentals](#8-security-fundamentals)
9. [SEO & Metadata](#9-seo--metadata-nextjs)
10. [Project Checklist](#10-project-checklist)

---

## 1. Design System Principles

### A. Design Tokens in CSS Variables

Define atomic design values in `global.css`. Changing a brand color should take one line of code.

```css
:root {
  /* OKLCH for predictable color mixing */
  --primary: oklch(0.65 0.12 185);
  --primary-foreground: oklch(0.98 0.02 185);
  
  /* Spacing scale */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 1rem;
  
  /* Z-Index Registry - Never fight z-index wars */
  --z-base: 0;
  --z-decor: 10;
  --z-content: 20;
  --z-sticky: 30;
  --z-overlay: 40;
  --z-tooltip: 50;
}
```

### B. Tailwind Configuration

Map CSS variables to Tailwind classes:
- ✅ **Do:** `bg-primary`, `text-primary-foreground`
- ❌ **Don't:** `bg-[#A3B2C1]` or `text-blue-500` (unless prototyping)

### C. Z-Index Registry

| Layer | Z-Value | Usage |
|-------|---------|-------|
| Base | 0 | Default content |
| Decor | 10 | Decorative elements |
| Content | 20 | Main content |
| Sticky | 30 | Headers, navigation |
| Overlay | 40 | Modals, drawers |
| Tooltip | 50 | Tooltips, popovers |

---

## 2. Component Strategy

### A. Primitive Layer (`/components/ui`)

"Dumb", highly reusable atoms with no business logic.

- Examples: `Button`, `Input`, `Badge`, `Separator`, `Card`
- Rule: Copy from shadcn/ui. Never modify for specific feature logic.
- Accept style overrides via `className` (using `tailwind-merge`)

### B. Feature Layer (`/components/sections` or `/components/features`)

"Smart" compositions of primitives.

- Examples: `HeroSection`, `LoginForm`, `PricingCard`

```tsx
// ❌ Bad
<div className="rounded bg-white p-4">...</div>

// ✅ Good
<Card><CardContent>...</CardContent></Card>
```

### C. The Rule of Three

> **Do not abstract until you've used a pattern three times.**
> 
> Premature abstraction is the root of all spaghetti code. It's better to have code duplication than the wrong abstraction.

---

## 3. Animation Guidelines

### Performance Hierarchy

#### Tier 1: CSS Native (Always Safe)
**Use for:** Hover states, simple fades, micro-interactions

```css
.hover-lift {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.hover-lift:hover {
  transform: translateY(-4px);
}
```

#### Tier 2: Framer Motion / Motion One
**Use for:** Layout changes (FLIP), exit animations, mounting presence, drag gestures

- React-aware, handles unmount problem gracefully (`AnimatePresence`)

#### Tier 3: GSAP (Heavy Artillery)
**Use for:** Complex timelines, scroll-linked physics, WebGL hybrids

- **ALWAYS** clean up instances (`ctx.revert()`) in `useEffect` or use `useGSAP()`
- `ScrollTrigger` is industry standard for "Scrollytelling"

### Animation Best Practices

| Principle | Implementation |
|-----------|----------------|
| Honor `prefers-reduced-motion` | Provide reduced-motion variants |
| Compositor-friendly | Use `transform`, `opacity` only |
| Never `transition: all` | Explicitly list properties |
| Input-driven | Avoid autoplay, respond to actions |
| Correct transform origin | Anchor motion where it starts |
| Interruptible | User input can cancel animations |

---

## 4. Developer Experience

### A. File Structure

Organize by **context**, not file type:

```
/components/ui          # Global primitives
/features/auth          # Contains LoginForm.tsx, useAuth.ts, auth.css
/sections/hero          # HeroSection + related assets
```

### B. TypeScript Rules

- **No `any`. Ever.**
- Define interfaces for props
- `<Button variant="ghost">` is better than `<Button type="2">`

### C. Layout Best Practices

- Use `layout.tsx` for persistent shells (navbars, footers)
- Use `page.tsx` only for data fetching and SEO
- Keep Pages as Server Components when possible

---

## 5. Web Interface Guidelines

### Interactions

| Guideline | Implementation |
|-----------|----------------|
| Keyboard works everywhere | Follow WAI-ARIA patterns |
| Clear focus | `:focus-visible` over `:focus` |
| Mobile input size | Font ≥16px to prevent iOS zoom |
| URL as state | Persist state in URL (filters, pagination) |
| Optimistic updates | Update UI immediately, reconcile on response |
| Loading buttons | Show indicator, keep original label |

### Content

| Guideline | Implementation |
|-----------|----------------|
| Typographic quotes | Use curly quotes `" "` not straight `" "` |
| Tabular numbers | `font-variant-numeric: tabular-nums` |
| Use ellipsis character | `…` not `...` |
| Non-breaking spaces | `10&nbsp;MB`, `⌘&nbsp;+&nbsp;K` |

### Forms

| Guideline | Implementation |
|-----------|----------------|
| Enter submits | When text input is focused |
| Labels everywhere | Every control has a `<label>` |
| Don't block typing | Allow input, show validation feedback |
| Error placement | Show next to fields, focus first error |

---

## 6. React Optimization

### Core Principles

- Optimize for **real** bottlenecks, not perceived ones
- **Profile before optimizing**

### Guidelines

```tsx
// ✅ Use React.memo for expensive pure components
const ExpensiveList = React.memo(({ items }) => { ... });

// ✅ useMemo for expensive calculations
const sorted = useMemo(() => 
  items.sort((a, b) => a.name.localeCompare(b.name)), 
  [items]
);

// ✅ useCallback when passing to memoized children
const handleClick = useCallback(() => { ... }, [dependency]);
```

### Anti-Patterns to Avoid

- ❌ Never mutate state directly
- ❌ Avoid excessive prop drilling
- ❌ Don't optimize without measuring
- ❌ Never use index as key in dynamic lists

---

## 7. Performance & Accessibility

### Performance Checklist

- [ ] Virtualize large lists (`react-window`, `content-visibility: auto`)
- [ ] Lazy load below-fold images (`loading="lazy"`)
- [ ] Preconnect to asset domains
- [ ] Preload critical fonts
- [ ] Subset fonts (only code points used)
- [ ] Set explicit image dimensions (no CLS)

### Accessibility Checklist

- [ ] Semantic HTML (`button`, `a`, `label`, `table`)
- [ ] Hierarchical headings (`h1-h6`)
- [ ] Skip link for keyboard users
- [ ] Icon-only buttons have `aria-label`
- [ ] Minimum contrast (prefer APCA over WCAG 2)
- [ ] `:hover`, `:focus` have more contrast than rest

---

## 8. Security Fundamentals

### Four Pillars

1. **Defense in Depth** - Multiple security layers (CSP, CSRF, rate limiting)
2. **Least Privilege** - Grant minimum permissions necessary
3. **Input Validation** - Never trust user data, use Zod/Yup
4. **Keep Updated** - Regular dependency audits (`npm audit`)

---

## 9. SEO & Metadata (Next.js)

### Complete Metadata Example

```tsx
// app/layout.tsx
export const metadata = {
  metadataBase: new URL("https://talesofgrey.com"),
  title: {
    default: "Tales of Grey | Newborn & Baby Photography in Kochi",
    template: "%s | Tales of Grey",
  },
  description: "Professional newborn and baby photography studio in Kochi...",
  keywords: ["newborn photography kochi", "baby photographer ernakulam", ...],
  
  openGraph: {
    title: "Tales of Grey",
    description: "Capturing the first chapter of your baby's story",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  
  twitter: {
    card: "summary_large_image",
    // ...
  },
};
```

### Schema Markup (Critical for SEO)

- Implement `LocalBusiness` schema
- Implement `FAQPage` schema (appears in Google results)

---

## 10. Project Checklist

### New Project Setup

- [ ] Next.js (App Router) + Tailwind CSS + TypeScript
- [ ] Define Color Palette (OKLCH) in CSS Variables
- [ ] Install shadcn/ui primitives
- [ ] Create `Container` utility for max-width consistency
- [ ] Add global animation utilities (`scroll-fade-up`, `hover-scale`)
- [ ] Configure ESLint + Prettier
- [ ] Set up Husky for pre-commit hooks

### Pre-Launch

- [ ] All images WebP format
- [ ] Lighthouse score > 90 (all categories)
- [ ] Schema markup implemented
- [ ] `robots.txt` and `sitemap.xml` configured
- [ ] Meta tags verified with social card validators
- [ ] Mobile testing on real devices

---

## Quick Reference Commands

```bash
# Add shadcn/ui component
npx shadcn@latest add button

# Analyze bundle
npx @next/bundle-analyzer

# Run Lighthouse
npx lighthouse https://talesofgrey.com --view
```

---

*Last updated: January 2026*
