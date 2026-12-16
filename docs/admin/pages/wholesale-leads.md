# /admin/wholesale-leads — Wholesale Leads

File: `src/pages/AdminWholesaleLeads.tsx`. Sidebar badge = leads with `status='new'`.

## Purpose
Track B2B enquiries from the /wholesale form: status pipeline, notes, CSV export.

## Data
`wholesale_leads` (all rows, newest first): `id, company_name, email, business_type, needs (message), source, whatsapp_sent, status (new|contacted|qualified|converted|lost), admin_notes, created_at, updated_at`. No edge functions.

## Layout
- H1 "Wholesale Leads" + "Track and follow up on B2B inquiries." Button **Export CSV (N)** (exports filtered rows: id, company_name, email, business_type, status, whatsapp_sent, source, needs, admin_notes, created_at, updated_at).
- Status chips with counts: All / New / Contacted / Qualified / Converted / Lost.
- Search: company, email, business type, needs, notes (client-side).
- Table: Company | Contact (mailto email) | Type | Status (inline colored select — saves immediately) | Received (date) | View/Hide.
- Expanded row: Lead details (Source, WhatsApp sent Yes/No), Message (`needs`), Internal notes textarea + **Save notes** + **Reply via email** (mailto).
- Loading spinner; empty "No leads match your filters."

## Known issues / oddities
- Page hard-codes gray Tailwind colours (`bg-white`, `text-gray-900`) and its own `p-6 max-w-7xl` wrapper — ignores theme tokens and **breaks in dark mode**; visually inconsistent with other pages.
- No phone / contact name / country fields shown (table only stores company + email).
- No owner/assignee, no follow-up date, no quote history, no activity timeline, no value/estimated order size, no conversion to customer/order.
- Notes are a single overwritten text field (no history).
- Duplicate page title.
