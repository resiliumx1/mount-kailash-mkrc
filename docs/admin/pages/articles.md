# /admin/articles — Articles

Files: `src/pages/AdminArticles.tsx`, `site-controls/ContentManager.tsx`, `src/lib/site-controls.ts` (`articleSchema`).

## Purpose
Create/edit/delete "Learn" articles (/learn, /learn/:slug).

## Data
`articles`: `id, title, slug, author, excerpt, body_markdown, cover_image, meta_description, is_published, published_date, updated_date`. Cover uploads go to storage bucket `product-images` under `articles/` (JPG/PNG/WebP ≤5 MB).

## Layout
- Button **Edit article cover photos** (link to `/admin/page-images?collection=articles`). No page H1.
- ContentManager list: Search (title), **Add new**; rows: title, slug, badge Published/Draft, **Edit**, delete (confirm "This removes the record from the site. This cannot be undone.").
- Edit view (full-page swap): **Back** (confirm if dirty), "Editing"/"New record", **Save**.
  Fields: Title (1–200, required), URL slug (lowercase-hyphen regex), Author (default "Mount Kailash Rejuvenation Centre"), Published (switch), Excerpt (≤600), Cover image URL (https or blank), SEO description (≤160), Upload cover image (file) + preview, tabs **Article text** (Markdown textarea, required) / **Preview** (rendered markdown).
- On save: `updated_date` = now; `published_date` set when first published.
- Empty "No records yet."; loading spinner; error with Retry.

## Known issues / oddities
- List isn't sorted by date (sorted by a non-existent display_order); no filters for draft/published; no pagination.
- Plain textarea Markdown (no rich editor, no image insert into body, no internal link picker).
- No scheduled publishing, no version history/revisions, no categories/tags, no author management.
- Slug not auto-generated from title.
- Cover upload goes to the product-images bucket (no media library).
