Build a responsive restaurant directory website "Eat on Elm" for downtown Greensboro using Eleventy 3.x

# Technical Stack Requirements

- **Framework**: Eleventy 3.x (pre-installed)
- **Database**: SQLite for data persistence
- **Templating**: Liquid templates
- **Styling**: Tailwind CSS (pre-installed)
- **Testing**: Jest (pre-installed)
- **Deployment**: Netlify CLI (pre-installed)
- **Forms**: Netlify Forms integration

# Core Features

## Restaurant Directory

- Import data from existing `elm-restaurants.csv`
- Display for each restaurant:
  - Business name
  - Complete street address
  - Contact details (phone, email)
  - Yelp rating integration
  - Cuisine category
  - Direct menu link

## Search & Navigation

- Implement filterable search with:
  - Real-time filtering by cuisine type
  - Location-based sorting
  - Rating filter options
- Create featured/sponsored section
- Design mobile-first responsive navigation

## Contact Form Integration

- Implement Netlify Forms with:
  - Required fields: Name, Email, Subject, Message
  - hCaptcha integration
  - Success/error state handling

## Technical Standards

- Implement semantic HTML5 structure
- Ensure WAI-ARIA compliance (WCAG 2.1)
- Add Schema.org restaurant markup
- Optimize meta tags for SEO
- Implement responsive image optimization
- Create comprehensive Jest test suite

## Eleventy Implementation

- Structure using layouts and partials
- Implement content management via data files
- Enable Markdown support for dynamic content
- Create custom Liquid filters
- Configure asset pipeline for CSS/JS
- Set up ESM module support
- Create Netlify deployment pipeline

# Performance Requirements

- Page load: Under 3 seconds
- Google Lighthouse: 90+ all categories
- Test coverage: 100%
- Accessibility: Zero WCAG violations

# Target Demographics

- Downtown workers
- Event attendees
- Tourists
- Local residents

Reference Eleventy documentation: https://www.11ty.dev/docs/
Schema.org restaurant guide: https://schema.org/Restaurant
