# /admin/page-images — Page Images (closest thing to a media library)

Files: `src/pages/AdminPageImages.tsx`, `site-controls/{ImageEditor,ImageLibrary,StoredPageImages}.tsx`, `src/hooks/use-page-images.ts`, `src/lib/page-image-catalog.ts` (PAGE_IMAGE_SLOTS), `src/lib/page-image-settings.ts`, `src/lib/page-image-upload.ts`.

## Purpose
Replace any photo on public pages (per page/section slot) and the image fields stored on records (products, retreats, gallery, video/webinar thumbnails, article covers, practitioner photos).

## Data
- `store_settings` key `site_images` = map slotId -> {url, alt, x, y, fit (cover|contain)}.
- Storage bucket `product-images`, folder `page-images/` (library; JPG/PNG/WebP ≤5MB).
- Record image fields: `products.image_url/additional_images`, `retreat_types.image_url/additional_images`, `retreat_gallery.image_url`, `retreat_videos.thumbnail_url`, `webinar_videos.thumbnail_url`, `articles.cover_image`, `consultation_practitioners.photo_url`.
- Deep links: `?page=Home|Shop|Wholesale|Retreats|School|Webinars|Consultations|The Answer|Business card|Shared`, `?collection=products|retreats|gallery|retreatVideos|webinars|articles|practitioners`.

## Layout (no H1)
Tabs **Page & section photos** | **Products, galleries & covers**.

### Page & section photos
- Toolbar: Page select (Home, Shop, Wholesale, Retreats, School, Webinars, Consultations, The Answer, Business card, Header & footers), "Search sections", **View page**.
- Heading "{Page} images" + count.
- Card grid: 4:3 preview (current or original), section name, slot label, "Custom image" / "Original image", **Edit image**.
- Empty "No images match this search."

### Products, galleries & covers
- Collection select (Product photos, Retreat programmes, Retreat gallery, Video thumbnails, Webinar thumbnails, Article covers, Practitioner photos), heading + "N records", search.
- Cards: preview, name, **Replace photo / Add photo**; for products & retreats 3 extra tiles "Photo 2–4".

### Image editor dialog (shared)
Title = slot label, description "page · section". Left: preview with load/error state ("Image ready" / "Image could not load"), **Upload photo**, **Image library** (picker dialog of uploaded page images), "JPG, PNG or WebP · Up to 5 MB". Right: Image URL; for page slots also Image description (alt ≤300), Image framing (Fill image area / Show entire image), Horizontal focus slider, Vertical focus slider. Footer: **Restore original** (with inline confirm), **Cancel** (confirm discard), **Save image** (disabled until loaded).

## Known issues / oddities
- The "library" only lists files in `page-images/`; product/retreat uploads elsewhere aren't browsable; no delete, rename, folders, tags, usage tracking.
- No alt text editing for record images (products etc.).
- Two image paths for products (here and on the Products page) — duplicated functionality.
- Very high z-index dialogs layered over other dialogs.
