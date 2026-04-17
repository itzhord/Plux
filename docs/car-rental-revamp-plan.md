# Car Rental Website Revamp Plan

## Goal
Rebuild the current car rental site into a modern, conversion-focused rental experience with a strong homepage, proper content pages, a complete checkout flow, and a cleaner information architecture.

## Current state audit
Based on the current workspace, the app already has partial routes and components, but the experience is fragmented:

- The root route exists, but it behaves more like a temporary landing page than a proper homepage.
- There is a separate /homepage route that appears to duplicate landing content and should likely be merged or redirected.
- /about exists, but it is visually unrelated to the rest of the product and needs a full redesign.
- /contact does not exist.
- /support does not exist, even though navigation points to it.
- /rentnow/[id] exists, which is good, but it is not yet a true product-driven checkout experience tied to the selected car.
- /payment exists, but it is not clearly connected to the booking journey and should either be integrated into the checkout flow or replaced.
- Footer and navigation contain placeholder or incomplete links.
- The current visual direction still reflects an older Figma-era layout and should be replaced with a cleaner, more premium, mobile-first UI.

## Inspiration research summary
Reference sites and patterns reviewed:

- SIXT: strong booking-first homepage, premium brand feel, clear pricing and location trust, good use of card-like content blocks.
- Enterprise: practical, service-focused layout, large fleet sections, trust and support messaging, strong “book now” clarity.
- Avis: prominent reservation form, deal-led homepage sections, clear benefits, and simple trip-based segmentation.
- Turo: modern marketplace feel, powerful search-first flow, trust through reviews, delivery options, and category browsing.

Useful external references:
- https://www.sixt.com/
- https://www.enterprise.com/en/home.html
- https://www.avis.com/
- https://turo.com/
- https://www.sixt.com/car-rental/usa
- https://turo.com/us/en/how-turo-works

### Key UI patterns to borrow, not copy
- Search-first hero with pickup/drop-off inputs above the fold.
- Clear trust indicators: ratings, locations, support, insurance, flexible cancellation.
- Strong vehicle cards with price, class, rating, and primary CTA.
- Sectioned homepage with deals, categories, benefits, reviews, and app/download prompts.
- Transparent booking summary on checkout pages.
- Mobile-first layout with persistent or sticky booking actions.

## Proposed product direction
This revamp should feel like a premium rental platform, not a recycled marketing page.

### Design principles
- Mobile-first
- Fast booking
- High trust
- Transparent pricing
- Clean hierarchy
- Modern premium styling
- Reusable UI primitives
- Easy future expansion for inventory, booking, payments, and support

### Visual direction
Use shadcn-svelte as the UI foundation and build a distinct visual language on top of it:
- Deep navy, slate, white, and one strong accent color
- Large rounded cards, soft shadows, and subtle borders
- Prominent imagery with controlled gradients
- Simple typography hierarchy
- Strong spacing and whitespace
- Minimal but polished motion

## Target information architecture

```mermaid
flowchart TD
  A[Home] --> B[Browse Cars]
  A --> C[How It Works]
  A --> D[About]
  A --> E[Contact]
  A --> F[Support / FAQ]

  B --> G[Car Details /rentnow/[id]]
  G --> H[Checkout / Payment]
  H --> I[Booking Confirmation]

  A --> J[Promotions / Featured Deals]
  A --> K[Locations]
  A --> L[App Download / Loyalty]
```

## Proposed route map

### Keep and improve
- / — canonical homepage
- /rents — browse and filter cars
- /rentnow/[id] — car details and checkout entry
- /about — redesigned company page
- /payment — either merged into checkout or redirected

### Add
- /contact — contact form, map, support channels, business hours
- /support — FAQ, policies, help center, rental requirements
- /terms — terms and conditions
- /privacy — privacy policy
- /booking/[id] or /checkout/[id] — optional future separation if checkout grows further

### Clean up or consolidate
- /homepage — likely redirect to /
- any placeholder or duplicate landing pages
- any dead links in Nav and Footer

## Recommended homepage structure

```mermaid
flowchart TB
  H[Homepage] --> H1[Sticky Nav]
  H --> H2[Hero with search + CTA]
  H --> H3[Featured categories]
  H --> H4[Top cars / best deals]
  H --> H5[Why choose us]
  H --> H6[How it works]
  H --> H7[Trust blocks: reviews, insurance, support]
  H --> H8[App download / loyalty]
  H --> H9[Newsletter / contact CTA]
  H --> H10[Footer]
```

### Homepage content blocks
1. Hero section
   - Strong headline
   - Pickup / drop-off search form
   - Primary CTA: Search cars
   - Secondary CTA: Browse fleet

2. Featured categories
   - SUV
   - Sedan
   - Luxury
   - Electric
   - Family
   - Sport

3. Featured inventory
   - Top 6–8 cars
   - Badge for popular, new, discounted, premium
   - Price, rating, capacity, transmission

4. Benefits section
   - No hidden fees
   - 24/7 support
   - Flexible cancellation
   - Insurance options
   - Fast pickup

5. How it works
   - Search
   - Choose car
   - Confirm dates
   - Pay and drive

6. Social proof
   - Ratings
   - Testimonials
   - Local coverage or branch locations

7. CTA sections
   - Download app
   - Contact us
   - Explore fleet

## Checkout / rentnow/[id] revamp plan
This route should become the main conversion page after a user selects a car.

### Responsibilities of /rentnow/[id]
- Show the exact selected car from the store
- Show images, specs, rating, and price summary
- Show pickup and drop-off date/time controls
- Show optional extras
- Show billing and payment form
- Show booking summary with taxes, fees, and total
- Show trust and policy information before payment
- Submit and confirm booking

### Suggested checkout layout
- Left column: car summary, images, selected dates, extras
- Right column: billing, payment method, total cost, CTA
- Mobile: stacked sections with a sticky bottom CTA

### Payment flow options
Option A: keep /rentnow/[id] as the full checkout page and deprecate /payment.
Option B: make /rentnow/[id] the car detail page and move payment into /payment/[id].

Recommended approach: Option A, because it reduces friction and keeps the booking journey shorter.

## About and Contact page strategy

### About page
Redesign as a credibility page with:
- Brand story
- Mission and values
- Fleet coverage stats
- Team / service philosophy
- Why choose us section
- Call to action back to browse cars

### Contact page
Create a clean support and business contact page with:
- Contact form
- Email, phone, support hours
- Branch/location cards
- Map embed or static location panel
- FAQ shortcut
- Social links

## Support page strategy
Since /support is already referenced in navigation, it should be implemented.

Include:
- FAQ accordion
- Rental requirements
- Insurance and deposit rules
- Cancellation policy
- Payment questions
- Pickup and return guidance
- Lost item / emergency contact section

## shadcn-svelte implementation direction
Use shadcn-svelte components as the base for the redesign:
- Button
- Card
- Badge
- Input
- Select
- Textarea
- Dialog
- Sheet
- Tabs
- Accordion
- Breadcrumb
- Separator
- Avatar
- Skeleton
- Toast / Sonner
- Table or Data Table where needed

Recommended use:
- Cards for car listings and benefit sections
- Dialog or Sheet for filters on mobile
- Accordion for support and FAQ
- Tabs for car categories and rental steps
- Badge for promotional labels
- Breadcrumb for car detail and checkout pages

## Data and state cleanup
The project should be normalized so the UI is driven by one source of truth.

### Suggested cleanup
- Consolidate car data into one shared store
- Remove duplicated mock arrays in routes if possible
- Standardize field names such as transmission, fuelCapacity, capacity, price, reviews, favorited
- Ensure booking pages derive their car data from the route id
- Add reusable types for cars, booking form state, and checkout totals
- Move repeated rating logic into a helper

## Content and UX improvements
- Add clear pricing breakdowns
- Add insurance and policy visibility near checkout
- Add trust badges and reviews near CTA buttons
- Add empty states and loading skeletons
- Add responsive filters and sorting
- Add accessible labels and keyboard navigation
- Add meaningful page titles and meta descriptions
- Add a real footer with working links

## Cleanup backlog
Potentially remove or refactor:
- Duplicate homepage route
- Old temporary layout fragments
- Placeholder buttons that do nothing
- Mock-only UI sections that are not part of the new brand story
- Repeated car mock data in multiple routes
- Old Figma-specific layout assumptions

## Suggested development phases

```mermaid
gantt
  title Car Rental Revamp Phases
  dateFormat  YYYY-MM-DD
  section Audit
  Route and component audit        :a1, 2026-04-17, 2d
  section Design System
  shadcn-svelte setup and tokens   :a2, after a1, 3d
  section Core Pages
  Home, About, Contact, Support    :a3, after a2, 5d
  section Booking Flow
  Car details and checkout revamp   :a4, after a3, 5d
  section Cleanup
  Remove duplicates and polish      :a5, after a4, 2d
```

## Priority order
1. Build the new homepage
2. Implement /contact and /support
3. Redesign /rentnow/[id] as the main booking and payment flow
4. Redesign /about as a trust page
5. Consolidate car data and clean up duplicated UI
6. Replace old layout patterns with shadcn-svelte components
7. Redirect or remove redundant routes

## Success criteria
- A polished homepage that feels current and premium
- Clear navigation with working links
- A working /rentnow/[id] booking journey tied to the selected car
- Contact and support pages that actually exist
- A stronger, more modern visual identity
- Less duplicated code and fewer mock-only fragments
- A scalable base for future feature work

## Final recommendation
Use this revamp as a proper product reset. Keep the current data model where useful, but rebuild the front-end experience from the homepage outward, with shadcn-svelte components, one clean booking flow, and a tighter information structure.
