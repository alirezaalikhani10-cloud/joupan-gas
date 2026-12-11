# Joupan Gas — Header refinement (Rev 2)

## Design intent
A premium, dark industrial header inspired by the current site's two-tier structure (contact strip + primary navigation), with a refined sticky/compact behavior.

## Behavior
- The complete header remains sticky at the top of the viewport.
- At scroll position above 28px, the utility/contact strip collapses and the primary navigation compacts from 82px to 68px.
- The brand mark scales down slightly when compacted.
- The header background becomes more opaque and its shadow/border gain contrast while scrolling.
- Product navigation is a three-column mega menu on desktop and a collapsible, stacked panel on mobile.
- The mobile navigation is scrollable within the available viewport height.
- Menus close after route navigation, outside pointer interaction, or Escape.
- `aria-expanded`, `aria-controls`, `aria-current`, visible keyboard focus, and reduced-motion handling are included.

## Header contents
- Utility bar: engineering tagline, public phone number and public email from the current site.
- Primary navigation: Home, Products, Industries, Projects, Resources, About, Contact.
- Product groups: industrial burners, boiler burners, and equipment/gas systems.
- Actions: language switch, inquiry CTA, and mobile menu toggle.

## Files changed
- `components/site-header.js`
- `app/globals.css`
- `preview.html`

## Verification
- The original site currently exposes a top contact/telephone line and a multi-level product navigation. This implementation keeps that information architecture while making it compact and sticky.
- JSX/JS parsing and CSS parsing should be run as part of the project checks.
- Browser tests should include desktop hover + keyboard navigation, scroll compaction, mobile menu open/close, product accordion, and both locales.
