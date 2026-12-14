# /consultations/manage/:token: Manage a consultation booking

**Purpose:** A private page where a client can view, reschedule or cancel a consultation. The link is emailed with the confirmation. The token is the booking's manage_token.

**Source:** src/pages/ConsultationManage.tsx. It reuses SlotPicker, ZoomJoinPanel and consultation.css. See consultations.md for the shared pieces.

## SEO
- title "Manage your consultation | Mount Kailash"
- description "Reschedule or cancel your private consultation with Rt. Hon. Priest Kailash."
- path /consultations/manage
- **noindex**

## Data
All reads and writes go through the edge function `consultation-manage`, called with `supabase.functions.invoke('consultation-manage', {body})`:
- `{token, action:'get'}` returns:
  - `booking` with: reference, status, starts_at, ends_at, mode, customer_name, customer_email, customer_timezone, amount, currency, notes, zoom_join_url, zoom_pending, cancelled_at, cancellation_reason, reschedule_count
  - `service` with: name, duration_minutes, duration_display_label
  - `practitioner` with: name, title, timezone
  - `policy` with: min_reschedule_notice_hours, min_cancel_notice_hours, max_reschedules
  - `can_reschedule`, `can_cancel`
- `{token, action:'slots', customer_timezone}` returns `{slots}`
- `{token, action:'reschedule', start, customer_timezone}` returns `{booking}`
- `{token, action:'cancel', reason?}`

There are no direct table reads. The customer data shown comes only from the function, for the token holder.

## States and verbatim copy
- **Loading:** skeleton.
- **Invalid link:** XCircle icon, H1 "This link is not valid", then the error text ("That booking link is not valid." by default), then the button "Book a consultation" (/consultations).
- **Loaded:**
  - Eyebrow "Your consultation". H1 "Manage Your Booking", or "This session was cancelled" if the booking is cancelled.
  - Intro: "You can reschedule or cancel your consultation below."
  - Fine line: "{service name || 'Private consultation'} · Reference {ref} · {customer name}"
  - Summary rows:
    - "Your time"
    - "His time" (practitioner timezone)
    - "Length"
    - "Paid" ("${amount} {currency}")
    - "Where": "Mount Kailash Rejuvenation Centre, Saint Lucia", or "Online, by Zoom" ("Online session" if cancelled)
  - ZoomJoinPanel: shown only for online bookings that are neither cancelled nor past.
- **Cancelled booking:** "This session was cancelled{: reason | .} You are welcome to book another session whenever you are ready." followed by the button "Book another session".
- **Past booking:** "This session has already taken place. Thank you for sitting with Priest Kailash."
- **Upcoming booking:**
  - Buttons "Reschedule this session" (disabled unless can_reschedule) and "Cancel this session" (outline; disabled unless can_cancel).
  - Text: "Changes can be made up to {min_reschedule_notice_hours} hours before your session." and "Times shown in {Zone}."
- **Reschedule panel:**
  - Eyebrow "Choose a new time", then the SlotPicker.
  - Buttons "← Keep my current time" and "Confirm new time" ("Moving…" while it saves).
  - Success toast: "Your session has moved" / "Now {full moment}. A fresh calendar invitation is on its way."
  - Error toast: "Could not move that session". If the message contains "no longer" or "just taken", the slots reload.
  - Slot-load error toast: "Could not load times".
- **Cancel dialog:**
  - Title "Cancel this consultation?"
  - Text: "Your time will be released for someone else. If you would rather move it, close this and choose Reschedule instead."
  - Field "Reason (optional)" (textarea).
  - Buttons "Keep my session" / "Cancel session".
  - Success toast: "Your session is cancelled" / "We have emailed you a confirmation. Reach out any time you would like to rebook."
  - Error toast: "Could not cancel".

## Flags
- No real token was used, so the page was not rendered with live data.
