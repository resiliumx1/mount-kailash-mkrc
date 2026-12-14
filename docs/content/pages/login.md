# /login — Customer sign in / sign up

**Purpose:** Customers sign in with email and password, or create an account, using Supabase Auth.

- **Source:** src/pages/CustomerLogin.tsx
- **Footer:** none
- **Header:** the global header

## SEO
- **title:** "Sign In | Mount Kailash"
- **description:** "Access your orders and account."
- **path:** /login
- **robots:** noindex

## Behaviour
- **Already signed in:** the page redirects to `location.state.from`, or to `/account` if no `from` is set.
- **Sign in:** calls `supabase.auth.signInWithPassword({email, password})`. On success, the auth state change triggers the redirect.
- **Sign up:** calls `supabase.auth.signUp({email, password, options:{emailRedirectTo: origin + '/account', data:{full_name}}})`.
  - On success it shows a toast: "Check your email" / "We've sent a confirmation link. Please verify your email to sign in."
- **Error:** shows a toast: "Login failed" / `{message || "Try again."}`

## Layout and verbatim copy
- Centred card, max-w-md, top padding pt-20
- Link: "← Back to site" (goes to /)
- Card title (serif):
  - Sign-in mode: "Welcome back"
  - Sign-up mode: "Create your account"
- Card description:
  - Sign-in mode: "Sign in to view your orders and order history."
  - Sign-up mode: "Sign up to track your orders and save your details."
- Fields:
  - "Full name" (sign-up mode only; required)
  - "Email" (required)
  - "Password" (required; minimum 6 characters)
- Submit button:
  - Sign-in mode: "Sign In"
  - Sign-up mode: "Create Account"
  - While submitting: "Please wait…"
- Mode toggle below the form:
  - Sign-in mode: "Don't have an account? Sign up"
  - Sign-up mode: "Already have an account? Sign in"
- Footnote: "Looking up a guest order? Use email lookup", linking to /account

## Flags
- No "forgot password" or reset flow exists.
- No social login exists.
