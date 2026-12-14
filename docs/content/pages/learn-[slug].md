# /learn/:slug: Article

**Purpose:** Shows a single published article, rendered from Markdown.

- **Source:** src/pages/LearnArticle.tsx (uses `react-markdown`) and src/hooks/use-articles.ts
- **Footer:** StoreFooter
- **Live data:** there are no published articles, so every slug currently redirects to /learn

## Data
`articles.select('*').eq('slug', slug).eq('is_published', true).maybeSingle()`

If the query returns nothing, the page runs `<Navigate to="/learn" replace>`. While loading, it shows skeletons.

## SEO
- **title:** `{title} | Mount Kailash Learn`, cut to 70 characters
- **description:** the first available of:
  - meta_description
  - excerpt
  - `"{title} — an article from Mount Kailash on Caribbean wellness medicine and traditional wellness."`

  Cut to 158 characters.
- **path:** /learn/{slug}
- **ogImage:** cover_image
- **breadcrumbs:** Learn › {title}
- **JSON-LD BlogPosting:**
  - headline
  - description
  - mainEntityOfPage / url (canonical)
  - image
  - datePublished and dateModified (ISO)
  - author (Person)
  - publisher: MKRC, logo `https://mountkailashslu.com/star-seal.png`

## Layout
- Container max-w-3xl, top padding pt-24
- Link "← All articles" (to /learn)
- H1: title, in Cormorant Garamond 500, size clamp(2rem, 4.5vw, 3rem)
- Byline: "By {author} · Published {Month D, YYYY} · Updated {date}". The "Updated" part appears only when the updated date differs from the published date.
- Cover image: full width, max-height 440, empty alt text
- Body: `.article-body prose prose-neutral` in DM Sans, 1.05rem, line-height 1.7, rendered with ReactMarkdown

## Article row type
See supabase.md (`articles`). Fields:
- id, slug, title, excerpt, body_markdown, author
- published_date, updated_date
- cover_image, meta_description
- is_published
- created_at, updated_at
