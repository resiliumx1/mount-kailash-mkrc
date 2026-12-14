# /terms-and-conditions — Terms and Conditions

Source: `src/pages/TermsAndConditions.tsx`. `/terms` redirects here. `src/pages/Terms.tsx` exists but is not routed.

## Purpose
Static legal page. No Supabase data. On mount it scrolls to the top (`useLayoutEffect` → `window.scrollTo(0,0)`).

## SEO
- title: "Terms & Conditions | Mount Kailash Rejuvenation Centre"
- description: "Terms and Conditions governing your use of the Mount Kailash Rejuvenation Centre website, products, retreats, programs, and services."
- path: /terms-and-conditions

## Layout
Same shell as /privacy-policy: `main min-h-screen pt-28 pb-20 px-6`, `article max-w-3xl`, serif H1 4xl/5xl, sections with `mb-10`, h2 "{n}. {title}" in serif 2xl/3xl, and bullet lists `list-disc pl-6 space-y-2`. No footer.

## Copy (verbatim)

# Terms and Conditions
For Mount Kailash Rejuvenation Centre / Mount Kailash

**Effective Date:** May 19, 2026

Welcome to mountkailashslu.com (“Website”), operated by Mount Kailash Rejuvenation Centre (“MKRC/Mount Kailash,” “we,” “our,” or “us”).

By accessing or using this Website, purchasing products, booking services, or participating in any program offered through the Website, you agree to these Terms and Conditions. If you do not agree, please do not use the Website.

## 1. Company Information
**Mount Kailash Rejuvenation Centre (MKRC) / Mount Kailash**
Marc, Bexon, Castries, Saint Lucia
Phone: +1 (758) 285-5195
Email: info@mountkailashslu.com
Website: mountkailashslu.com

Some products may also be distributed through:
**Mount Kailash LLC**
Lake Worth, Florida, USA
1 (305) 942-9407

## 2. Services and Products
Mount Kailash/MKRC provides wellness-related services and products, including but not limited to:
- Herbal products and supplements
- Wellness retreats and healing experiences
- Educational courses and certifications
- Wellness consultations
- Plant-based culinary experiences
- White-label and manufacturing services
- Workshops, events, and wellness programs

All offerings are subject to availability and may be modified or discontinued without notice.

## 3. Medical Disclaimer
The information provided on this Website is for educational and informational purposes only and is not intended to diagnose, treat, cure, or prevent any disease.

Our herbal products, wellness programs, consultations, and educational materials are not substitutes for professional medical advice, diagnosis, or treatment.

Always consult a qualified healthcare provider before beginning any herbal, dietary, detox, or wellness program, especially if you are pregnant, nursing, taking medication, or have a medical condition.

Statements regarding dietary supplements have not been evaluated by the U.S. Food and Drug Administration (FDA).

## 4. Eligibility
By using this Website, you confirm that:
- You are at least 18 years old or have parental/guardian consent;
- You are legally capable of entering binding agreements;
- You will use the Website only for lawful purposes.

## 5. Orders and Payments
All prices are listed in the applicable currency displayed on the Website.

Mount Kailash/MKRC reserves the right to:
- Refuse or cancel orders;
- Limit quantities purchased;
- Correct pricing errors;
- Modify pricing at any time.

Payments must be completed before products or services are delivered unless otherwise agreed in writing.

## 6. Shipping and Delivery
Shipping times are estimates only and may vary due to customs, weather, carrier delays, or international regulations.

Customers are responsible for:
- Providing accurate shipping information;
- Any customs duties, import taxes, or fees applicable in their country.

Mount Kailash/MKRC is not responsible for delays caused by third-party carriers or customs authorities.

## 7. Returns and Refunds
Due to the nature of herbal and wellness products, opened consumable products are generally non-refundable unless defective or damaged upon arrival.

For retreats, programs, or events:
- Deposits may be non-refundable;
- Refund eligibility depends on the cancellation policy provided at booking.

Requests must be submitted in writing to info@mountkailashslu.com (mailto) within 7 days of receiving the product or service issue.

## 8. Retreats and Wellness Programs
Participation in retreats, detox programs, workshops, or wellness experiences is voluntary and undertaken at your own risk.

By participating, you acknowledge that:
- Wellness activities may involve physical, emotional, or dietary changes;
- Results vary by individual;
- Mount Kailash/MKRC is not liable for personal injuries, allergic reactions, or outcomes arising from participation except where prohibited by law.

Participants are responsible for disclosing relevant medical conditions, allergies, dietary restrictions, or physical limitations before participation.

## 9. Intellectual Property
All Website content, including:
- Logos
- Text
- Graphics
- Images
- Videos
- Educational materials
- Product names
- Course content

are the property of Mount Kailash/MKRC unless otherwise stated and are protected by intellectual property laws.

You may not reproduce, distribute, modify, or commercially exploit any content without prior written permission.

## 10. User Conduct
You agree not to:
- Use the Website unlawfully;
- Attempt unauthorized access to systems or data;
- Upload harmful code or malicious software;
- Misrepresent your identity;
- Interfere with Website functionality.

Mount Kailash/MKRC reserves the right to restrict or terminate access for violations.

## 11. Third-Party Links
The Website may contain links to third-party websites or services. Mount Kailash/MKRC is not responsible for the content, privacy practices, or policies of third-party sites.

## 12. Limitation of Liability
To the fullest extent permitted by law, Mount Kailash/MKRC shall not be liable for:
- Indirect or consequential damages;
- Loss of profits or business opportunities;
- Delays or interruptions;
- Allergic reactions or individual sensitivities;
- Decisions made based on Website content.

Use of the Website and products/services is at your own risk.

## 13. Indemnification
You agree to indemnify and hold harmless Mount Kailash/MKRC, its affiliates, officers, staff, facilitators, and partners from claims, damages, liabilities, or expenses arising from your use of the Website or violation of these Terms.

## 14. Privacy
Your use of the Website is also governed by our Privacy Policy (link to /privacy-policy).

## 15. Governing Law
These Terms and Conditions shall be governed and interpreted in accordance with the laws of Saint Lucia and, where applicable to payment processing, consumer transactions, or U.S.-based operations, the laws of the State of Florida, United States of America.

Any disputes arising from the use of this Website, products, services, or transactions shall be subject to the jurisdiction of the courts of Saint Lucia and/or the State of Florida, depending on the nature and location of the transaction or legal matter.

## 16. Changes to Terms
Mount Kailash/MKRC reserves the right to update or modify these Terms at any time. Continued use of the Website after changes are posted constitutes acceptance of the updated Terms.

---
← Back to home (link to /)

## Flags
- This page is the clearest source for both business numbers: St Lucia +1 (758) 285-5195 (matches the live store_settings WhatsApp) and Mount Kailash LLC, Lake Worth FL, 1 (305) 942-9407 (the number hard-coded in many components).
- The 7-day refund-request window and the "deposits may be non-refundable" wording should be checked against the retreat and consultation booking copy.
