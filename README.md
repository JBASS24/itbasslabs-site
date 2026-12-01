# itbasslabs.com

Static site published with GitHub Pages, which builds it with Jekyll on every push to `main`.

## Where things live

- `_layouts/default.html`: the page shell (head, header, footer, scripts).
- `_layouts/page.html`: inner pages; the cobalt hero comes from the `hero:` block in each page's front matter.
- `_includes/header.html`, `_includes/footer.html`, `_includes/ridge.html`: the menu, the footer and the mountain illustration, written once.
- `_data/nav.yml`: menu links. `_data/footer.yml`: footer link columns.
- `assets/site.css`: all styles. `assets/site.js`: contact form (mailto), trees and the route line.

## Add a page

1. Create `my-page/index.html` with front matter:

   ```
   ---
   layout: page
   title: "Page title | ITBASS Labs"
   description: "One sentence for search results."
   hero:
     title: "Heading without a final period"
     lead: "One or two sentences."
   ---
   <section><div class="wrap">...</div></section>
   ```

2. Add it to `_data/nav.yml` and/or `_data/footer.yml` if it should appear in the menu or footer, and to `sitemap.xml`.

## Preview locally

```
gem install jekyll
jekyll serve
```
