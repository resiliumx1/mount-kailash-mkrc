# Admin schema (public schema, columns only)

Source: information_schema.columns, run 2026-12-16. No row data was queried.
Types abbreviated: timestamptz, varchar, enum = USER-DEFINED.

## Commerce: orders & fulfilment

- **orders**: id (uuid), user_id (uuid), delivery_zone_id (uuid), shipping_rate_id (uuid), subtotal_usd (numeric), subtotal_xcd (numeric), shipping_usd (numeric), shipping_xcd (numeric), total_usd (numeric), total_xcd (numeric), created_at (timestamptz), updated_at (timestamptz), is_test (boolean), shipping_address (jsonb), discount_usd (numeric), refunded_usd (numeric), billing_same_as_shipping (boolean), order_number (text), email (text), phone (text), delivery_type (text), address_line1 (text), address_line2 (text), city (text), state_province (text), postal_code (text), country (text), currency_used (text), payment_method (text), payment_status (text), status (text), customer_notes (text), admin_notes (text), whatsapp_notes (text), tracking_number (text), tracking_carrier (text), payment_transaction_id (text), customer_name (text), fulfillment_status (text), note (text), coupon_code (text), utm_source (text), utm_medium (text), utm_campaign (text), utm_content (text), utm_term (text), referral_code (text), landing_path (text), billing_name (text), billing_address_line1 (text), billing_address_line2 (text), billing_city (text), billing_state_province (text), billing_postal_code (text), billing_country (text)
- **order_items**: id (uuid), order_id (uuid), product_id (uuid), quantity (integer), price_usd (numeric), price_xcd (numeric), created_at (timestamptz), unit_price (numeric), product_name (text)
- **order_refunds**: id (uuid), order_id (uuid), amount_usd (numeric), created_by (uuid), created_at (timestamptz), items (jsonb), includes_shipping (boolean), customer_emailed_at (timestamptz), reason (text), admin_note (text), transaction_id (text), refund_transaction_id (text), kind (text), status (text)
- **order_status_history** -- _UNUSED by admin UI_: id (uuid), order_id (uuid), changed_by (uuid), created_at (timestamptz), status (text), previous_status (text), notes (text)
- **tracking_subscriptions**: id (uuid), order_id (uuid), verified (boolean), verify_token (uuid), unsubscribe_token (uuid), active (boolean), last_notified_at (timestamptz), created_at (timestamptz), updated_at (timestamptz), channel (text), contact (text), last_known_status (text), last_known_fulfillment (text), last_known_tracking (text)
- **legacy_woocommerce_orders** -- _read-only Woo archive tab in Orders_: order_id (bigint), order_date (timestamptz), order_total (numeric), status (text), currency (text), first_name (text), last_name (text), email (text), phone (text), address (text), city (text), state (text), postcode (text), country (text), payment_method (text), items (text)
- **cart_items**: id (uuid), user_id (uuid), product_id (uuid), quantity (integer), created_at (timestamptz), updated_at (timestamptz), variant_id (uuid)

## Commerce: catalogue & inventory

- **products**: id (uuid), price_usd (numeric), price_xcd (numeric), category_id (uuid), is_featured (boolean), is_active (boolean), display_order (integer), created_at (timestamptz), updated_at (timestamptz), original_price_usd (numeric), original_price_xcd (numeric), woo_product_id (integer), secondary_category_id (uuid), is_digital (boolean), expires_at (timestamptz), track_inventory (boolean), stock_quantity (integer), low_stock_threshold (integer), name (text), slug (text), short_description (text), description (text), product_type (text), image_url (text), badge (text), stock_status (text), traditional_use (text), pharmaceutical_info (text), ingredients (text), dosage_instructions (text), contraindications (text), size_info (text), additional_images (ARRAY), promotion_text (text), promotion_badge (text), label_image_url (text)
- **product_variants** -- _not exposed in admin_: id (uuid), product_id (uuid), size_oz (integer), price_usd (numeric), price_xcd (numeric), discount_percent (integer), is_default (boolean), created_at (timestamptz), size_label (text), stock_status (text)
- **product_categories**: id (uuid), display_order (integer), created_at (timestamptz), name (text), slug (text), description (text)
- **product_conditions**: id (uuid), display_order (integer), created_at (timestamptz), name (text), slug (text), description (text)
- **product_condition_assignments**: id (uuid), product_id (uuid), condition_id (uuid), created_at (timestamptz)
- **bundle_items**: id (uuid), bundle_id (uuid), product_id (uuid), quantity (integer), created_at (timestamptz)
- **reviews**: id (uuid), product_id (uuid), rating (integer), images (jsonb), helpful_count (integer), is_verified_purchase (boolean), created_at (timestamptz), user_name (text), user_email (text), title (text), content (text), status (text)

## Commerce: marketing

- **coupons**: id (uuid), discount_value (numeric), min_order_usd (numeric), max_uses (integer), max_uses_per_customer (integer), used_count (integer), product_ids (ARRAY), category_ids (ARRAY), starts_at (timestamptz), expires_at (timestamptz), is_active (boolean), created_by (uuid), created_at (timestamptz), updated_at (timestamptz), code (text), description (text), discount_type (text)
- **coupon_redemptions** -- _not exposed in admin_: id (uuid), coupon_id (uuid), order_id (uuid), discount_usd (numeric), created_at (timestamptz), email (text)
- **abandoned_carts**: id (uuid), user_id (uuid), items (jsonb), subtotal_usd (numeric), recovered (boolean), recovered_order_id (uuid), last_seen_at (timestamptz), created_at (timestamptz), updated_at (timestamptz), recovery_sent_at (timestamptz), recovery_sent_count (integer), reminder_stage (integer), last_reminder_at (timestamptz), webhook_synced_at (timestamptz), email (text), customer_name (text), phone (text), admin_notes (text), webhook_last_status (text)
- **abandoned_cart_events**: id (uuid), cart_id (uuid), value_usd (numeric), created_at (timestamptz), event_type (text), channel (text), detail (text)
- **wholesale_leads**: id (uuid), whatsapp_sent (boolean), created_at (timestamptz), status (enum), updated_at (timestamptz), company_name (text), email (text), business_type (text), needs (text), source (text), admin_notes (text)

## Finance: payment plans & alerts

- **payment_plans**: id (uuid), total_amount (numeric), amount_paid (numeric), balance_remaining (numeric), min_payment (numeric), created_by (uuid), created_at (timestamptz), updated_at (timestamptz), archived_at (timestamptz), archived_by (uuid), customer_name (text), customer_email (text), package_name (text), status (text), notes (text)
- **payments**: id (uuid), plan_id (uuid), amount (numeric), created_at (timestamptz), refunded_amount (numeric), parent_payment_id (uuid), created_by (uuid), paypal_capture_id (text), status (text), type (text), card_last4 (text), card_type (text), reason (text), admin_note (text)
- **plan_billing_schedules** -- _read in plan detail_: created_by (uuid), created_at (timestamptz), updated_at (timestamptz), id (uuid), plan_id (uuid), amount (numeric), next_run_date (date), last_run_at (timestamptz), failure_count (integer), cadence (text), status (text), last_error (text), authnet_subscription_id (text), customer_profile_id (text), payment_profile_id (text)
- **payment_plan_audit**: plan_id (uuid), id (uuid), created_at (timestamptz), changes (jsonb), actor_id (uuid), action (text), actor_email (text)
- **failed_order_alerts**: id (uuid), amount_usd (numeric), payload (jsonb), resolved (boolean), created_at (timestamptz), paypal_capture_id (text), paypal_order_id (text), customer_email (text), customer_name (text), error_message (text)
- **payment_attempts**: id (uuid), cart_total_usd (numeric), payload (jsonb), created_at (timestamptz), stage (text), error_name (text), error_message (text), paypal_debug_id (text), paypal_order_id (text), customer_email (text), user_agent (text)
- **powertranz_test_log**: id (uuid), approved (boolean), amount (numeric), created_by (uuid), created_at (timestamptz), order_id (text), card_brand (text), card_last4 (text), iso_response_code (text), response_message (text), transaction_identifier (text), currency (text)
- **email_send_failures**: id (uuid), order_id (uuid), created_at (timestamptz), email_type (text), recipient (text), error_message (text)

## Bookings & education

- **consultation_bookings**: id (uuid), created_at (timestamptz), updated_at (timestamptz), service_id (uuid), practitioner_id (uuid), starts_at (timestamptz), ends_at (timestamptz), intake_answers (jsonb), amount (numeric), discount_usd (numeric), order_id (uuid), manage_token (uuid), ics_sequence (integer), reminder_24h_sent_at (timestamptz), reminder_1h_sent_at (timestamptz), cancelled_at (timestamptz), rescheduled_from_id (uuid), reschedule_count (integer), needs_verification (boolean), booking_reference (text), customer_name (text), customer_email (text), customer_phone (text), customer_timezone (text), notes (text), mode (text), status (text), currency (text), coupon_code (text), payment_method (text), payment_transaction_id (text), zoom_join_url (text), zoom_start_url (text), zoom_meeting_id (text), zoom_error (text), cancellation_reason (text), internal_notes (text), utm_source (text), utm_medium (text), utm_campaign (text), utm_content (text), utm_term (text), referral_code (text), landing_path (text), user_agent (text), ip_address (text), package_email (text), package_purchase_email (text)
- **consultation_services**: id (uuid), duration_minutes (integer), buffer_before_minutes (integer), buffer_after_minutes (integer), price_usd (numeric), price_xcd (numeric), practitioner_id (uuid), product_id (uuid), is_active (boolean), display_order (integer), min_notice_hours (integer), max_advance_days (integer), max_per_day (integer), created_at (timestamptz), updated_at (timestamptz), requires_payment (boolean), price_needs_confirmation (boolean), name (text), slug (text), description (text), long_description (text), mode (text), image_url (text), icon (text), admin_note (text), duration_display_label (text)
- **consultation_practitioners**: id (uuid), is_active (boolean), display_order (integer), created_at (timestamptz), updated_at (timestamptz), name (text), title (text), bio (text), photo_url (text), timezone (text), zoom_user_email (text)
- **consultation_settings**: id (uuid), value (jsonb), updated_at (timestamptz), key (text)
- **consultation_intake_questions** -- _not exposed in admin_: id (uuid), service_id (uuid), options (jsonb), is_required (boolean), display_order (integer), is_active (boolean), created_at (timestamptz), updated_at (timestamptz), question (text), type (text)
- **consultation_editor_invites**: invited_at (timestamptz), accepted_at (timestamptz), expires_at (timestamptz), last_sent_at (timestamptz), resend_count (integer), created_at (timestamptz), updated_at (timestamptz), id (uuid), invited_by (uuid), email (text), display_name (text), status (text)
- **retreat_bookings** -- _NO admin page_: id (uuid), retreat_type_id (uuid), retreat_date_id (uuid), user_id (uuid), guest_count (integer), start_date (date), end_date (date), total_usd (numeric), deposit_usd (numeric), created_at (timestamptz), updated_at (timestamptz), amount_paid_usd (numeric), balance_due_usd (numeric), status (text), payment_status (text), contact_name (text), contact_email (text), contact_phone (text), special_requests (text), payment_option (text), paypal_order_id (text), paypal_capture_id (text)
- **retreat_types**: id (uuid), min_nights (integer), max_nights (integer), base_price_usd (numeric), max_capacity (integer), includes (jsonb), is_active (boolean), created_at (timestamptz), updated_at (timestamptz), slug (text), name (text), type (text), price_type (text), description (text), image_url (text), additional_images (ARRAY)
- **retreat_dates**: id (uuid), retreat_type_id (uuid), start_date (date), end_date (date), spots_total (integer), spots_booked (integer), price_override_usd (numeric), is_published (boolean), created_at (timestamptz), updated_at (timestamptz), promo_label (text), description (text)
- **retreat_gallery**: id (uuid), display_order (integer), is_featured (boolean), created_at (timestamptz), title (text), description (text), image_url (text), category (text), custom_category_label (text)
- **retreat_videos**: id (uuid), display_order (integer), is_featured (boolean), created_at (timestamptz), title (text), description (text), video_url (text), thumbnail_url (text), category (text)
- **solo_pricing_tiers**: id (uuid), min_nights (integer), max_nights (integer), nightly_rate_usd (numeric), discount_percent (integer), created_at (timestamptz)
- **webinar_videos**: id (uuid), published_at (timestamptz), is_featured (boolean), display_order (integer), created_at (timestamptz), youtube_video_id (text), title (text), description (text), thumbnail_url (text), category (text)

## Customers & administration

- **profiles** -- _no Customers UI_: id (uuid), is_admin (boolean), created_at (timestamptz), updated_at (timestamptz), email (text), full_name (text), phone (text), country_code (text), preferred_currency (text)
- **user_roles**: id (uuid), user_id (uuid), role (enum), created_at (timestamptz), created_by (uuid)
- **notifications**: id (uuid), is_read (boolean), related_order_id (uuid), created_at (timestamptz), type (text), title (text), body (text)

## Website management

- **store_settings**: id (uuid), value (jsonb), updated_at (timestamptz), key (text)
- **shipping_rates**: id (uuid), base_rate_usd (numeric), per_item_rate_usd (numeric), is_active (boolean), created_at (timestamptz), region (text), countries (ARRAY), estimated_days (text)
- **delivery_zones**: id (uuid), fee_xcd (numeric), fee_usd (numeric), same_day_available (boolean), same_day_cutoff (time without time zone), is_active (boolean), created_at (timestamptz), name (text), areas (ARRAY), delivery_time (text)
- **articles**: id (uuid), published_date (date), updated_date (date), is_published (boolean), created_at (timestamptz), updated_at (timestamptz), slug (text), title (text), excerpt (text), body_markdown (text), author (text), cover_image (text), meta_description (text)
- **testimonials**: id (uuid), is_featured (boolean), display_order (integer), created_at (timestamptz), audience (text), quote (text), author_name (text), author_title (text), condition_addressed (text), results (text)

## Chat / concierge

- **chat_analytics_events**: id (uuid), metadata (jsonb), created_at (timestamptz), event_type (text), session_id (text), product_name (text), symptom (text)
- **concierge_conversations**: id (uuid), user_id (uuid), messages (jsonb), escalated (boolean), created_at (timestamptz), updated_at (timestamptz), session_id (text), escalation_reason (text)

## Other tables

- **consultation_availability**: id (uuid), practitioner_id (uuid), day_of_week (smallint), start_time (time without time zone), end_time (time without time zone), is_active (boolean), created_at (timestamptz), updated_at (timestamptz)
- **consultation_availability_overrides**: id (uuid), practitioner_id (uuid), date (date), is_available (boolean), start_time (time without time zone), end_time (time without time zone), created_at (timestamptz), updated_at (timestamptz), reason (text)
- **consultation_calendly_events**: id (uuid), starts_at (timestamptz), ends_at (timestamptz), raw (jsonb), synced_at (timestamptz), created_at (timestamptz), updated_at (timestamptz), sent_confirmation_at (timestamptz), calendly_event_uri (text), calendly_invitee_uri (text), organizer_name (text), organizer_email (text), event_name (text), invitee_name (text), invitee_email (text), invitee_timezone (text), status (text), location_type (text), join_url (text)
- **consultation_practitioners_public**: id (uuid), is_active (boolean), display_order (integer), name (text), title (text), bio (text), photo_url (text), timezone (text)
- **review_helpfulness**: id (uuid), review_id (uuid), created_at (timestamptz), session_id (text)
- **reviews_public**: id (uuid), product_id (uuid), rating (integer), images (jsonb), helpful_count (integer), is_verified_purchase (boolean), created_at (timestamptz), user_name (text), title (text), content (text), status (text)

## Retired: wce_* (13 tables, old event, not in admin)

wce_campaign_links, wce_faqs, wce_itinerary, wce_leads, wce_livestream_entitlements, wce_media, wce_organiser_invites, wce_page_events, wce_partners, wce_pathways, wce_referral_codes, wce_settings, wce_speakers
