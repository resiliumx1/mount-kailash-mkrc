# /learn: Learn (article index)

**Purpose:** A blog index of published `articles`. **The live database has no published articles.** It has one unpublished draft ("Site controls verification draft"). Visitors therefore see only the empty state.

- **Source:** src/pages/Learn.tsx and src/hooks/use-articles.ts.
- **Footer:** StoreFooter.
- **Header:** the global StoreHeader. Its site search can link here with `?q=`.

## SEO
- **title:** "Caribbean Herbal Medicine Articles | Mount Kailash"
- **description:** "Plain-language articles on Caribbean clinical wellness medicine, herbal formulations and traditional practice from Mount Kailash, Saint Lucia."
- **path:** /learn
- **breadcrumbs:** Learn
- **JSON-LD:** a `Blog` with these fields:
  - name: "Mount Kailash Learn"
  - description: "Articles on Caribbean clinical wellness medicine, herbal formulations and traditional wellness practice from Mount Kailash Rejuvenation Centre."
  - publisher: MKRC
  - `blogPost[]`: one BlogPosting per listed article, with headline, url, datePublished and author.

## Data
```
articles.select('id, slug, title, excerpt, author, published_date, updated_date, cover_image, meta_description')
  .eq('is_published', true).order('published_date', {ascending:false, nullsFirst:false})
```
- `?q=` filters the results on the client, matching title, excerpt and body_markdown.
- **BUG:** body_markdown is not in the select, so the search never matches article bodies.

## Layout and verbatim copy
- Container: max-w-4xl, pt-24.
- **H1:** "Learn". Cormorant Garamond 500, clamp(2rem, 5vw, 3.25rem).
- **Intro:** "Plain-language articles on Caribbean clinical wellness medicine, herbal formulations and traditional wellness practice, from the team at Mount Kailash."
- **States:**
  - Loading: "Loading articles…"
  - Empty: "No articles published yet. Check back soon." With a query: `No articles matched “{q}”.`
  - List: one item per article, separated by bottom borders. Each item is a link to `/learn/{slug}` containing:
    - the cover_image, if present (max height 320, object-cover, empty alt)
    - an H2 title in Cormorant, underlined on hover
    - the excerpt
    - a byline: "{author} · {Month D, YYYY}"

## Flags
- **Live state is empty.** No published articles exist. The only row is the draft `site-controls-verification-draft` (author "Mount Kailash Rejuvenation Centre", body "Internal verification draft. Not published."). It appears to be a leftover admin test.
- **No index list exists.** Nothing in public/sitemap.xml or elsewhere lists articles.
