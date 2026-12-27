# Loblaw Digital · Rich product listing page

## Problem statement

Shoppers need to browse and narrow a catalog on any screen. Merchandisers need to place promotions between product rows without changing the grid renderer.

## Solution and user stories

1. As a shopper, I want comparable product cards so I can assess items at a glance.
2. As a shopper, I want a category dropdown and progressive loading so I can explore relevant products without reloading the page.
3. As a shopper, I want clear feedback when products are loading, unavailable or missing so I know what to do next.
4. As a merchandiser, I want to configure content by row so placement stays consistent across screen sizes.

## Implementation decisions

- Use npm, Next.js App Router, React and strict TypeScript. Build the light design system first. Share MUI theme tokens with Tailwind CSS v4 for layout. Use Inter, white cards, light gray surfaces, Loblaws-inspired red and orange accents, and darker red buttons.
- Keep page assembly separate from product components. Keep listing state local. Hooks manage fetching, column measurement and scrolling. The service fetches the Fake Store API catalog once per successful page load, validates the response and deduplicates by product ID.
- Filter before slicing visible products. Use IntersectionObserver to reveal batches of eight. Measure the rendered grid columns so placement follows CSS breakpoints.
- A pure grid composition function inserts typed rich blocks after complete product rows. Local configuration supplies ID, type, one-based row and props. A registry maps types to components. Adding a type requires a component, typed props and registration.

## Acceptance criteria

| ID | Observable result |
| --- | --- |
| AC1 | The design preview shows colors, typography, button states, category select, card, banner, skeleton, empty and error states. The listing reuses these styles. |
| AC2 | Mobile, tablet and desktop show 2, 3 and 4 columns respectively. Every card shows image, title, price, customer rating and Add to Cart. |
| AC3 | One labeled category dropdown works at every width. Selecting a category limits results. All categories clears it. Both reset the visible batch without navigation or refetching. |
| AC4 | With 20 unique matches, scrolling reveals 8, then 16, then 20 products. Further scrolling adds nothing. Duplicate IDs appear once. |
| AC5 | A full-width promotion follows row 2 by default, after 4, 6 or 8 products respectively. It appears once when that row is complete, moves on resize and disappears if filtering leaves too few products. Rich blocks never count as products. |
| AC6 | Changing only the configured row to 3 moves the desktop banner after product 12 as scrolling reveals it. |
| AC7 | Pending requests show skeletons. Zero matches show an empty state. Failed or invalid responses show an error with a working retry. |

## Testing decisions

Use Playwright through the browser. Mock catalog responses for repeatable checks of AC1–AC5 and AC7, including resizing and filtering after scrolling. Assert visible content, order and network requests. Verify AC6 during the demo. Run a separate live API smoke test for product and image loading.

## Out of scope

Cart functionality, checkout, additional rich component types, production optimization and exhaustive testing.

## Interview delivery

Target 45 minutes, maximum 60 including a five-minute demo. Record screen and microphone continuously from planning through demo. Explain AI direction, review, debugging, architecture, extensibility and limitations. Stop implementation when recording ends. Submit accessible recording and repository links with a README covering setup, AI tools and limitations. Exclude credentials.
