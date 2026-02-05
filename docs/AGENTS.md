# Tales of Grey - Agent Guidelines

> Premium baby photography studio website for Kochi

## Project Reference Files

- **Development Guidelines:** [docs/DEVELOPMENT_GUIDELINES.md](file:///Users/sidharth/Documents/tales-of-grey/docs/DEVELOPMENT_GUIDELINES.md)
  - Design system principles
  - Component strategy
  - Animation guidelines
  - React optimization
  - SEO best practices

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4
- **UI:** shadcn/ui components
- **Animations:** GSAP + ScrollTrigger
- **Language:** TypeScript

## Key Principles

1. **Centralize Everything** - Single source of truth for design tokens
2. **Compose Complexities** - Primitives → Feature components
3. **Animate Responsibly** - CSS first, GSAP for complex timelines
4. **Profile Before Optimizing** - Measure, then improve

## Quick Commands

```bash
# Add shadcn component
npx shadcn@latest add button

# Run dev server
npm run dev

# Build for production
npm run build
```

## MCP Servers Available

- `shadcn` - UI component installation
- `next-devtools` - Next.js debugging tools