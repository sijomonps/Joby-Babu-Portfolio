Kind: Service / individual academic portfolio (`page-type=service`, `site-kind=other`).
Design: U—Shape charcoal and orange, Georgia and JetBrains Mono, portrait split hero, editorial lists, and one typographic moment in Community work.

# Dr. Jobi Babu portfolio plan

The [Village Green redesign](village-green-residences-1-DESIGN.md) supersedes the U—Shape design direction below. It uses a light green ground, forest green panels, Inter, and a photo index for research, teaching, and community work. The architecture and résumé content from this plan still apply.

Build an English academic portfolio that helps researchers, social work students, and workshop organisers understand Dr. Jobi Babu’s work. The opening screen identifies him as an Assistant Professor in the School of Social Work at Marian College Kuttikkanam. The rest of the page shows concrete examples of his research, teaching, and community work. The primary action is **Explore research**.

This handoff covers the design and scope for a future local Next.js build. Vercel is the intended deployment target for a later phase.

## Start here

1. Read the [UI specification](docs/UI-SPEC.md) for composition, tokens, breakpoints, assets, and interaction states.
2. Use the public draft in [Content and sources](docs/CONTENT-AND-SOURCES.md) directly. The web research notes are for editors.
3. Build the sections in the order below, starting with a static layout and the supplied portrait. Add the motion and small screen navigation after the content fits.

## Page order

| Section | Visitor’s question | Main visual | Desktop size |
| --- | --- | --- | --- |
| `#top` · Hero | Who is Dr. Jobi Babu? | Supplied portrait, with the name and role beside it | 1 screen |
| `#research` · Selected research | What has he published or studied? | Featured publication in type with three bibliography rows | 1 screen |
| `#teaching` · Teaching and supervision | What does he teach and guide? | Classroom or teaching material, with a text layout if an image is unavailable | 1 screen |
| `#community` · Community work | How does his work reach beyond the classroom? | Large Wayanad / Idukki / Kerala type moment and three examples | 1 screen |
| `#background` · Academic background | Where did he study and teach? | Parallel education and teaching appointment lists | 1 screen |
| Footer | Where can I go next? | Compact footer with section links and an optional professional email | Part of the final screen |

The home page is the complete first release. Keep the bibliography, role history, and examples short. Use one row per item and one primary visual per section. Future pages can extend the bibliography if a separate archive becomes useful.

## Next.js build decisions

- Use the App Router, TypeScript, npm, and plain CSS. Use `src/app/globals.css` for tokens, resets, and shared layout. Use a CSS module only when a component needs isolated styles.
- Set `output: 'export'` in `next.config.ts`. Keep `/` as a static route. `npm run build` produces `out/`. Use local, pre-sized images with `next/image` and `unoptimized`, or a native `<picture>` when serving multiple pre-sized variants. Reserve each image’s dimensions. [Next.js static export guide](https://nextjs.org/docs/app/guides/static-exports#image-optimization)
- Put the approved public copy in `src/content/portfolio.ts`. Define typed arrays for publications, projects, community examples, education, and appointments. An optional `href` is the only reason to render a publication as a link. Keep professional email nullable and derive the footer action from it.
- Keep sections as Server Components. CSS handles hover, focus, and the hero entrance. If the mobile disclosure or the community moment requires JavaScript, keep it in a small Client Component. Render the complete content in HTML first.
- Set `lang="en"`, page title, description, and theme colour. Prepare a local 1200 × 630 share image using the name and portrait during the build. Add the absolute canonical URL and social image URL when the production domain is known.
- Copy only intended public assets to `public/`. Keep the résumé and editorial notes outside the exported site. A separately approved, redacted public CV can be added later.

```text
src/app/layout.tsx
src/app/page.tsx
src/app/globals.css
src/components/SiteHeader.tsx
src/components/Hero.tsx
src/components/SelectedResearch.tsx
src/components/Teaching.tsx
src/components/CommunityWork.tsx
src/components/AcademicBackground.tsx
src/components/SiteFooter.tsx
src/content/portfolio.ts
public/assets/jobi-babu-portrait.webp
```

## Implementation passes

| Pass | Work | Done when |
| --- | --- | --- |
| 1. Layout | Scaffold Next.js, add shared CSS, prepare the portrait derivative, and build the header and hero. | At 1440 × 900 the hero fills the opening screen with the portrait and primary action visible. At 390 px the name, role, action, and portrait stack cleanly. |
| 2. Content | Add the four remaining sections, footer, and approved copy. Keep text compositions for unavailable photography. | The page reads in order with a working anchor for each menu item and no empty media frames. |
| 3. Finish | Apply responsive spacing, focus styles, motion and still states, image sizes, and sharing metadata. | The full page remains usable on narrow screens, from the keyboard, and with reduced motion. |
| 4. Build review | Build the static export and inspect the rendered page with the acceptance checklist below. | `out/index.html` and its linked assets work locally over HTTP. Record any missing publication links, photos, or contact details as editorial follow-ups. |

## Acceptance checklist for the build

- Inspect 1440 × 900, 1024 × 768, 820 × 1180, 768 × 1024, 390 × 844, and a 320 px width. Check alignment, hero fit, image framing, and long titles. Allow the page to grow on short screens or when zoomed.
- Verify the skip link, keyboard order, mobile navigation, anchor targets, and visible focus. Check normal text contrast at 4.5:1 or higher and control targets at least 44 px high on mobile.
- Check that the page works with reduced motion and presents complete content before client-side enhancements load. Inspect the built page for broken links and images and unexpected layout shifts.
- Compare the exported copy and files with the content inventory. The first build is ready for review using the supplied portrait, static text compositions, and internal navigation alone. Add workshop photos, publisher links, or professional contact only when their sources are ready.

## Reusable handoff prompt

> Build the local Next.js portfolio using `PORTFOLIO-PLAN.md`, `docs/UI-SPEC.md`, and the public draft in `docs/CONTENT-AND-SOURCES.md`. Implement one pass at a time, starting with the header and hero using `Person_image.jpeg`. Keep the U—Shape tokens and composition. Use the documented text fallbacks when extra photos or links are unavailable. Deliver a local static build for review. Deployment is a separate task.
