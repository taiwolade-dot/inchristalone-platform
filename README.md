# InChristAlone AI Platform

> **160+ AI-powered ministry prompt functions for Nigerian Baptist churches, pastors, and ministry leaders**

Built by **Rev. Taiwo Lade** · InChristAlone Digital & AI Solutions · Victory Baptist Church, Lokotiye, Nigeria

---

## 🚀 Quick Start in GitHub Codespaces

### Option A — One-Click Launch
[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/YOUR_USERNAME/inchristalone-ai)

### Option B — Manual
1. Push this repo to GitHub
2. Click **Code → Codespaces → Create codespace on main**
3. Wait ~60 seconds for the environment to auto-configure
4. The dev server starts automatically on port **5173**
5. Click **Open in Browser** from the Ports tab

---

## ⚙️ Environment Setup

### 1. Configure Firebase
Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com):
- Enable **Authentication** → Email/Password + Google
- Create **Firestore** database (production mode)
- Copy your config values

### 2. Add Secrets to Codespaces
Go to **GitHub → Settings → Codespaces → Secrets** and add:

| Secret Name | Value |
|---|---|
| `VITE_FIREBASE_API_KEY` | Your Firebase API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | your-project.firebaseapp.com |
| `VITE_FIREBASE_PROJECT_ID` | your-project-id |
| `VITE_FIREBASE_STORAGE_BUCKET` | your-project.appspot.com |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | 12345678 |
| `VITE_FIREBASE_APP_ID` | 1:...:web:... |

### 3. Run Locally
```bash
npm install
npm run dev
# → http://localhost:5173
```

---

## 📁 Project Structure

```
inchristalone-ai/
├── .devcontainer/
│   └── devcontainer.json       # Codespace environment config
├── src/
│   ├── components/
│   │   └── Layout.jsx          # Navbar + Footer
│   ├── hooks/
│   │   ├── useAuth.js          # Firebase Auth context
│   │   └── useFavourites.js    # localStorage favourites
│   ├── lib/
│   │   ├── firebase.js         # Firebase initialization
│   │   └── prompts.js          # All 160 prompt functions
│   ├── pages/
│   │   ├── HomePage.jsx        # Landing page
│   │   ├── LoginPage.jsx       # Sign in
│   │   ├── RegisterPage.jsx    # Create account
│   │   ├── DashboardPage.jsx   # User dashboard
│   │   ├── PromptsPage.jsx     # Main prompts library + AI generation
│   │   ├── FavouritesPage.jsx  # Saved prompts
│   │   ├── SubscribePage.jsx   # Payment & subscription
│   │   ├── AdminPage.jsx       # User management
│   │   └── NotFoundPage.jsx    # 404
│   ├── styles/
│   │   └── global.css          # Brand variables & utilities
│   ├── App.jsx                 # Routes
│   └── main.jsx                # Entry point
├── .env.example                # Environment variables template
├── index.html                  # HTML entry
├── netlify.toml                # Netlify deployment config
├── vite.config.js              # Vite config (host: 0.0.0.0 for Codespaces)
└── package.json
```

---

## 🎨 Brand & Design

| Element | Value |
|---|---|
| Primary Color | Royal Blue `#1a3a6b` |
| Accent Color | Gold `#c9a84c` |
| Display Font | Cormorant Garamond |
| Body Font | Lexend |
| Logo | ICA badge (blue with gold text) |

---

## 💰 Pricing & Payments

| Plan | Price | Access |
|---|---|---|
| Free | ₦0 | ~115 free prompts |
| Weekly | ₦700/week | All 160 prompts + AI generation |
| Monthly | ₦2,000/month | Everything + best value |

**Payment Methods:** Paystack · OPay (7035260945) · Bank Transfer · USSD

---

## 📋 Prompt Categories (160 total)

| # | Category | Count |
|---|---|---|
| 1 | Sermon & Preaching | 20 |
| 2 | Prayer & Intercession | 20 |
| 3 | Evangelism & Outreach | 15 |
| 4 | Pastoral Care | 10 |
| 5 | Worship & Music | 6 |
| 6 | Church Administration | 8 |
| 7 | Discipleship & Teaching | 7 |
| 8 | Youth & Children | 6 |
| 9 | Digital & Social Media | 7 |
| 10 | Counseling & Support | 4 |
| 11 | Missions & Evangelism | 4 |
| 12 | Stewardship & Finance | 4 |

---

## 🚢 Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

Add your `VITE_FIREBASE_*` secrets in **Netlify → Site Settings → Environment Variables**.

---

## 🔐 Admin Access

- Default admin email: `admin@inchristalone.com`
- To grant admin: set user's `subscription` field to `"admin"` in Firestore Console
- Admin panel route: `/admin`

---

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite 5
- **Routing:** React Router v6
- **Backend:** Firebase (Auth + Firestore)
- **AI:** Anthropic Claude Sonnet (via `/v1/messages`)
- **Payments:** Paystack · OPay · Bank Transfer
- **Hosting:** Netlify
- **Dev Environment:** GitHub Codespaces

---

## 🙏 About

*Equipping churches, pastors, and young people across Nigeria with Digital & AI skills for the Kingdom of God.*

**Contact:** Rev. Taiwo Lade · WhatsApp: +234 703 526 0945  
**Church:** Victory Baptist Church, Lokotiye, Nigeria  
**Ministry:** InChristAlone Digital & AI Solutions  
**Network:** Nazareth Baptist Association · School of Missions & Evangelism
