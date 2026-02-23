# Mount Kailash School - Authentication System Documentation

## Overview
A complete authentication system has been integrated into the Mount Kailash School website, featuring:
- **Login/Register modals** with elegant Sacred Modernism design
- **Google Sign-In integration** (One-Tap and button)
- **User session management** (localStorage-based)
- **Responsive navigation bar** with user menu
- **Full light/dark mode support**
- **Analytics tracking** for all authentication events

---

## Features

### 1. Top Navigation Bar
- **Fixed position** at the top of every page
- **Logo with link** back to homepage
- **Theme toggle button** (synced across pages)
- **Login/Register buttons** (shown when logged out)
- **User menu with dropdown** (shown when logged in)
  - Profile picture (avatar)
  - Username display
  - Dropdown with:
    - My Profile
    - My Courses
    - Settings
    - Logout

### 2. Login Modal
- **Email/password form**
- **Google Sign-In button**
- **"Remember me" checkbox**
- **"Forgot password?" link**
- **Switch to Register** link
- **Close on outside click** or X button
- **Form validation** (client-side)

### 3. Register Modal
- **Full name, email, password fields**
- **Password confirmation**
- **Terms & Privacy checkbox** (required)
- **Google Sign-In button**
- **Switch to Login** link
- **Close on outside click** or X button
- **Form validation** with password matching

### 4. Google Sign-In Integration
- **Google Identity Services** library loaded
- **One-Tap prompt** (can be enabled on page load)
- **Sign-In button** in both modals
- **JWT token handling** (client-side parsing for demo)
- **User data extraction** (name, email, picture)

### 5. User Session Management
- **localStorage persistence** for user data
- **Auto-login** on page refresh
- **Logout** clears session
- **User avatar** from Google or generated via UI Avatars API
- **Seamless navigation** between pages (session persists)

### 6. Notifications
- **Success messages** for login/register/logout
- **Error messages** for validation failures
- **Styled consistently** with site design
- **Auto-dismiss** after 4 seconds

---

## Technical Implementation

### Files Modified

#### HTML Files:
1. **index.html** (Main landing page)
   - Added top navigation bar with auth buttons/user menu
   - Added Google Sign-In script tag
   - Added login and register modal HTML

2. **mount-kailash-enrollment.html** (Enrollment page)
   - Added auth buttons to header
   - Added Google Sign-In script tag
   - Includes app.js for modal functionality

#### CSS Files:
1. **styles.css** (Main stylesheet)
   - Added `.top-nav` styles for fixed navigation bar
   - Added `.auth-modal` styles for login/register modals
   - Added `.user-menu` and dropdown styles
   - Added `.auth-form` input and button styles
   - Added responsive breakpoints for mobile

2. **mount-kailash-styles.css** (Enrollment stylesheet)
   - Added `.auth-buttons-enrollment` styles
   - Added `.user-menu-enrollment` styles
   - Added responsive adjustments

#### JavaScript Files:
1. **app.js** (Main application logic)
   - `openLoginModal()` / `closeLoginModal()`
   - `openRegisterModal()` / `closeRegisterModal()`
   - `switchToLogin()` / `switchToRegister()`
   - `handleLogin(event)` - form submission handler
   - `handleRegister(event)` - form submission handler
   - `handleCredentialResponse(response)` - Google Sign-In callback
   - `parseJwt(token)` - JWT token parser
   - `updateUIForLoggedInUser(user)` - UI state management
   - `toggleUserDropdown()` - dropdown menu toggle
   - `handleLogout()` - logout handler
   - `showNotification(message, type)` - notification system
   - Theme toggle sync for top nav
   - Auto-login on page load

2. **mount-kailash-enrollment.js** (Enrollment page logic)
   - `updateEnrollmentUIForLoggedInUser(user)` - enrollment page UI state
   - Auto-login check on page load
   - Theme sync

---

## Google Sign-In Setup

### Prerequisites:
To enable Google Sign-In, you need to:

1. **Create a Google Cloud Project**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing

2. **Enable Google Identity Services API**
   - Navigate to "APIs & Services" > "Library"
   - Search for "Google Identity Services"
   - Enable the API

3. **Create OAuth 2.0 Credentials**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth client ID"
   - Select "Web application"
   - Add authorized origins:
     - `http://localhost` (for testing)
     - `https://yourdomain.com` (production)
   - Add authorized redirect URIs (if needed)
   - Save and copy your **Client ID**

4. **Update the HTML**
   Replace `YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com` with your actual Client ID in:
   - `index.html` (line ~880 in the `#g_id_onload` div)

### Client ID Location:
```html
<div id="g_id_onload"
     data-client_id="YOUR_ACTUAL_CLIENT_ID_HERE.apps.googleusercontent.com"
     data-callback="handleCredentialResponse"
     data-auto_prompt="false">
</div>
```

### Testing Google Sign-In:
1. Replace the placeholder Client ID
2. Serve the site over HTTPS or from localhost
3. Open the login modal
4. Click "Sign in with Google"
5. The `handleCredentialResponse()` function will receive a JWT token
6. User data is extracted and session created

---

## Backend Integration (TODO)

The current implementation is **client-side only** for demo purposes. For production:

### 1. Server-Side Token Verification
```javascript
// Instead of client-side parseJwt(), send token to backend:
async function handleCredentialResponse(response) {
    const token = response.credential;
    
    // Send to your backend for verification
    const result = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
    });
    
    const userData = await result.json();
    // Store secure session token, not raw user data
    localStorage.setItem('authToken', userData.sessionToken);
    updateUIForLoggedInUser(userData.user);
}
```

### 2. Email/Password Authentication
```javascript
// Replace the setTimeout simulation in handleLogin():
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('authToken', data.token);
            updateUIForLoggedInUser(data.user);
            closeLoginModal();
            showNotification('Welcome back!', 'success');
        } else {
            const error = await response.json();
            showNotification(error.message, 'error');
        }
    } catch (error) {
        showNotification('Login failed. Please try again.', 'error');
    }
}
```

### 3. Registration Backend
```javascript
// Replace the setTimeout simulation in handleRegister():
async function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    try {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        
        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('authToken', data.token);
            updateUIForLoggedInUser(data.user);
            closeRegisterModal();
            showNotification('Account created!', 'success');
        } else {
            const error = await response.json();
            showNotification(error.message, 'error');
        }
    } catch (error) {
        showNotification('Registration failed. Please try again.', 'error');
    }
}
```

### 4. Secure Session Management
- Store JWT tokens in **httpOnly cookies** (server-side) instead of localStorage
- Implement **refresh tokens** for extended sessions
- Add **CSRF protection**
- Use **bcrypt** or **Argon2** for password hashing
- Implement **rate limiting** on auth endpoints
- Add **email verification** for new accounts

### 5. Backend API Endpoints Needed:
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - Email/password login
- `POST /api/auth/google` - Verify Google token & create/login user
- `POST /api/auth/logout` - Invalidate session
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/forgot-password` - Send password reset email
- `POST /api/auth/reset-password` - Reset password with token

---

## Design Philosophy

### Sacred Modernism Aesthetic:
- **Earthy color palette** (olive-drab, terracotta, ochre)
- **Elegant typography** (Cormorant Garamond for headings)
- **Subtle animations** (slideUp, fadeIn)
- **Organic spacing** and asymmetry
- **Full light/dark mode** support
- **No generic tech vibes** - everything feels handcrafted

### User Experience:
- **Minimal friction** - quick login/register
- **Clear visual hierarchy**
- **Accessible** (keyboard navigation, ARIA labels)
- **Responsive** - mobile-first design
- **Persistent sessions** across page navigation
- **Helpful feedback** via notifications

---

## Analytics Events Tracked

All authentication actions trigger Google Analytics events (if `gtag` is defined):

| Event Name | Category | Label | Description |
|------------|----------|-------|-------------|
| `open_login_modal` | Authentication | Login Modal Opened | User clicks Login button |
| `open_register_modal` | Authentication | Register Modal Opened | User clicks Register button |
| `login` | Authentication | Email Login Success | Successful email/password login |
| `login` | Authentication | Google Sign-In Success | Successful Google login |
| `sign_up` | Authentication | Email Registration Success | Successful email registration |
| `logout` | Authentication | User Logout | User logs out |
| `theme_toggle` | UI | light/dark | Theme toggle in nav bar |

### Example Analytics Query:
```javascript
// In Google Analytics 4, query for:
// Event name: login
// Event parameter: event_label = "Google Sign-In Success"
```

---

## Responsive Behavior

### Desktop (>768px):
- Full navigation bar with logo text
- Login + Register buttons visible
- User dropdown menu with all options
- Modal centered with 480px max width

### Tablet (768px - 1024px):
- Logo text hidden, icon only
- Both auth buttons visible
- Modal responsive width (90%)

### Mobile (<768px):
- Logo icon only
- Login button hidden (Register only)
- User avatar shown without name
- Modal full width with padding
- Form elements stack vertically

---

## Security Considerations

### Current Implementation (Client-Side Demo):
⚠️ **WARNING**: The current system is for **DEMO PURPOSES ONLY**
- User data stored in localStorage (not secure)
- No server-side validation
- JWT parsed client-side (vulnerable)
- No password encryption
- No session expiration
- No rate limiting

### Production Requirements:
✅ **Must implement** for production:
1. **Server-side authentication** with secure backend
2. **HTTPS only** - no plain HTTP
3. **Session tokens** in httpOnly cookies
4. **Password hashing** (bcrypt/Argon2)
5. **Input sanitization** to prevent XSS/SQL injection
6. **Rate limiting** on login/register endpoints
7. **Email verification** for new accounts
8. **Password strength requirements**
9. **CSRF protection**
10. **Secure password reset flow**

---

## Testing Checklist

### Login Flow:
- [ ] Open login modal
- [ ] Enter email/password
- [ ] Submit form → see success notification
- [ ] UI updates to show user menu
- [ ] Refresh page → still logged in
- [ ] Logout → returns to login/register buttons

### Register Flow:
- [ ] Open register modal
- [ ] Fill all fields
- [ ] Password mismatch → error shown
- [ ] Successful registration → see welcome notification
- [ ] UI updates to show user menu
- [ ] User data persists on refresh

### Google Sign-In:
- [ ] Click "Sign in with Google" button
- [ ] Google popup appears
- [ ] Select account
- [ ] User logged in with Google profile pic
- [ ] Name and email displayed
- [ ] Session persists

### Navigation:
- [ ] Login on homepage → navigate to enrollment page → still logged in
- [ ] Logout on enrollment page → navigate to homepage → logged out
- [ ] Theme toggle syncs across pages

### Responsive:
- [ ] Desktop: Full nav with logo text
- [ ] Tablet: Logo icon only
- [ ] Mobile: Register button only, modal full width
- [ ] Form inputs work on touch devices

---

## Future Enhancements

### Phase 1 (Recommended):
- [ ] Backend API integration
- [ ] Secure session management
- [ ] Email verification
- [ ] Password reset flow
- [ ] Profile editing page

### Phase 2 (Optional):
- [ ] Social login (Facebook, Apple)
- [ ] Two-factor authentication (2FA)
- [ ] "My Courses" dashboard
- [ ] Enrollment progress tracking
- [ ] Student portal integration

### Phase 3 (Advanced):
- [ ] OAuth provider setup (allow others to login with your site)
- [ ] SSO (Single Sign-On) for enterprise customers
- [ ] Biometric authentication (WebAuthn)
- [ ] Activity logging and audit trail
- [ ] Admin panel for user management

---

## Support & Customization

### Changing Colors:
Edit CSS variables in `styles.css`:
```css
:root {
    --olive-drab: #3D4A2C;
    --terracotta: #A0522D;
    --ochre: #C9A227;
}
```

### Changing Avatar Service:
Replace UI Avatars with your preferred service in `app.js`:
```javascript
avatar: `https://ui-avatars.com/api/?name=${name}&background=A0522D&color=F5F1E8`
// Or use Gravatar:
avatar: `https://www.gravatar.com/avatar/${md5(email)}?d=identicon`
```

### Adding New Fields:
To add custom fields (e.g., phone number):
1. Add input to modal HTML
2. Extract value in form handler
3. Include in user object
4. Store in backend database

---

## Troubleshooting

### "Google Sign-In button not appearing"
- Check that Client ID is replaced in HTML
- Verify Google Identity Services script is loaded
- Open browser console for errors
- Ensure site is on https:// or localhost

### "User not staying logged in"
- Check localStorage in DevTools (Application tab)
- Verify `updateUIForLoggedInUser()` is called on page load
- Check for JavaScript errors in console

### "Modal not closing"
- Verify modal has class `auth-modal`
- Check that `closeLoginModal()` is defined in app.js
- Ensure app.js is loaded before enrollment.js

### "Theme not syncing"
- Confirm localStorage is not disabled
- Check that `themeToggleTop` button has correct ID
- Verify theme icon update logic in JS

---

## Credits & License

**Design System**: Sacred Modernism by Mount Kailash School
**Authentication UI**: Custom-built for Mount Kailash School
**Google Sign-In**: Google Identity Services
**Avatar Service**: UI Avatars API (https://ui-avatars.com)

---

## Contact & Support

For authentication system support or customization:
- Email: support@mountkailashslu.com
- WhatsApp: +1 (758) 867-5355

---

*Last Updated: February 2026*
*System Version: 1.0*
