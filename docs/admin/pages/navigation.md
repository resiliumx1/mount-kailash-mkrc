# /admin/navigation — Navigation

Files: `src/pages/AdminNavigation.tsx`, `SettingEditor`, `navigationSchema`/`navigationDefault`.

## Purpose
Edit the public site's main menu and footer links.

## Data
`store_settings` key `site_navigation` = {header: [{label ≤40, to (site path or https; /admin & /wce blocked), visible}] max 9, footer: [{label, to, group Shop|Explore|Information, visible}] max 24}.

## Layout (no H1)
SettingEditor toolbar (Unsaved/Saved, View page, Discard, Save changes), then:
- "Main navigation": each item row = Label input, Destination input, Visible switch, Move up, Move down, Remove. **Add link** (disabled at 9; default "New link" -> /learn).
- "Footer links": same + Footer column select (Shop/Explore/Information). **Add link** (max 24).

## Known issues / oddities
- No page picker (free-text URLs), no nested/dropdown menus, no preview.
- Inputs have no visible labels (aria-label only).
