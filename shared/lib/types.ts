export type Category = { id: string; name: string; slug: string; description: string | null; display_order: number | null };

export type Product = {
  id: string; slug: string; name: string;
  short_description: string | null; description: string | null;
  price_usd: number | null; price_xcd: number | null;
  original_price_usd: number | null; original_price_xcd: number | null;
  image_url: string | null; additional_images: string[] | null; label_image_url: string | null;
  product_type: string | null; badge: string | null; promotion_badge: string | null; promotion_text: string | null;
  ingredients: string | null; dosage_instructions: string | null; contraindications: string | null;
  traditional_use: string | null; pharmaceutical_info: string | null; size_info: string | null;
  is_featured: boolean | null; is_digital: boolean | null; stock_status: string | null;
  category_id: string | null; secondary_category_id: string | null; display_order: number | null;
  expires_at: string | null;
  track_inventory?: boolean | null; stock_quantity?: number | null; low_stock_threshold?: number | null;
  product_categories?: Category | null;
};

export type Condition = { id: string; name: string; slug: string; description?: string | null; display_order?: number | null; icon?: string | null };
export type ConditionAssignment = { product_id: string; condition_id: string };

export type Review = {
  id: string; product_id: string; rating: number; title: string | null; content: string | null;
  user_name: string | null; created_at: string; is_verified_purchase: boolean | null; images: string[] | null; helpful_count: number | null;
};

export type Testimonial = {
  id: string; audience: string | null; author_name: string; author_title: string | null;
  condition_addressed: string | null; quote: string; results: string | null; is_featured: boolean | null; display_order: number | null;
};

export type RetreatType = {
  id: string; slug: string; name: string; type: string; description: string | null; image_url: string | null;
  additional_images: string[] | null; base_price_usd: number | null; price_type: string | null;
  includes: string[] | null; is_active: boolean | null; max_capacity: number | null; min_nights: number | null; max_nights: number | null;
};

export type RetreatDate = {
  id: string; retreat_type_id: string; start_date: string; end_date: string; description: string | null;
  price_override_usd: number | null; promo_label: string | null; spots_booked: number | null; spots_total: number | null; is_published: boolean | null;
  retreat_types?: RetreatType | null;
};

export type SoloTier = { id: string; min_nights: number; max_nights: number | null; nightly_rate_usd: number; discount_percent: number | null; [k: string]: unknown };
export type RetreatGalleryItem = { id: string; image_url: string; caption?: string | null; [k: string]: unknown };
export type RetreatVideo = { id: string; video_url: string; title?: string | null; category?: string | null; [k: string]: unknown };

export type ConsultationService = {
  id: string; slug: string; name: string; description: string | null; long_description: string | null;
  duration_minutes: number | null; duration_display_label: string | null; price_usd: number | null; price_xcd: number | null;
  price_needs_confirmation: boolean | null; mode: string | null; icon: string | null; image_url: string | null;
  display_order: number | null; requires_payment: boolean | null;
};

export type Webinar = {
  id: string; youtube_video_id: string; title: string; description: string | null;
  thumbnail_url: string | null; published_at: string | null; category: string | null; is_featured: boolean | null;
};

export type Article = {
  id: string; slug: string; title: string; excerpt: string | null; author: string | null; body?: string | null; content?: string | null;
  body_markdown?: string | null;
  published_date: string | null; cover_image: string | null; meta_description: string | null;
};
