# Resend form setup (Netlify)

The “Get in touch” form sends leads to **Nilegoddess11@gmail.com** via Resend, with no mail client opening.

## 1. Get a Resend API key

1. Go to [resend.com](https://resend.com) and sign up (free tier is enough).
2. In the dashboard, open **API Keys** and create a new key.
3. Copy the key (it starts with `re_`).

## 2. Add the key in Netlify

1. In Netlify: your site → **Site configuration** → **Environment variables**.
2. Add a variable:
   - **Key:** `RESEND_API_KEY`
   - **Value:** your Resend API key (e.g. `re_xxxxxxxxx`).
3. Save. Redeploy the site so the function sees the new variable.

## 3. Deploy with the function

The form only works when the **whole project** is deployed to Netlify (so that `netlify/functions/submit-lead.js` is available).

- **Option A:** Connect the project to Netlify with Git and deploy from the repo (recommended).
- **Option B:** Drag the **project root folder** (the one that contains both `goddess-business-card.html` and the `netlify` folder) into [Netlify Drop](https://app.netlify.com/drop).  
  If you only upload the `goddess-card-deploy` folder, the function is not included and the form will fail.

## What gets sent

Each submission is emailed to **Nilegoddess11@gmail.com** with:

- Name, Organization, Phone, Email  
- Best way to reach (Call / SMS / Email)  
- Plain text and HTML, with reply-to set to the submitter’s email when provided  

The sender address is Resend’s default `onboarding@resend.dev`. To use your own domain later, add and verify it in the Resend dashboard and change `FROM_EMAIL` in `netlify/functions/submit-lead.js`.
