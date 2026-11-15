# ToolsHub Pro (toolshub.vercel.app) 🚀
> **World-Class Digital & AI Tools E-Commerce Platform • Architecture, Client Portal & Operations**

---

## 🌟 Key Updates & Specifications

1. **100% English Language**: All copywriting, headlines, labels, variants, and messages across the entire store are in clean, professional English.
2. **Hidden Admin Operations Panel (Private URL & Security Passcode)**:
   - The Admin Panel is **completely hidden** from public navigation, dropdowns, and client menus.
   - Accessible only by authorized administrators visiting `/admin` directly (or clicking the private admin trigger in the footer) and entering the Master Security Passcode: **`admin789`**.
3. **Dedicated Client Area (Customer Portal)**:
   - Prominently placed in the navbar for customers.
   - Shows real-time order verification (`Pending` / `Approved`).
   - **Instant Credentials Revelation**: As soon as admin verifies the payment TrxID, the user's login ID, password, instructions, and official link unlock instantly with 1-click copy.
4. **Interactive Navbar Features**:
   - **Tools & Categories Dropdown**: Instant flyout menu listing all 6 AI categories (AI Writing & LLMs, AI Image, AI Video, Voice, Design Bundles, SEO & Marketing).
   - **Dedicated Search Bar**: Live filtering across all tools by name or features.
   - **Personal Accounts Link**: Quick-jump anchor to the Personal Accounts spotlight.
   - **About ToolsHub Pro Link**: Quick-jump anchor to the platform story and metrics.
   - **Dual Currency Switcher (BDT ৳ / USD $)**: Instant 1-click global currency conversion.
   - **Dark Mode 🌙 / Light Mode ☀️ Toggle**: Seamless theme switching with persistent local storage.
5. **Dedicated Personal Accounts Spotlight Section (`#personal-accounts`)**:
   - Explains the difference between Personal Accounts (100% private access on personal Gmail, private chat history, private API keys) vs. Shared Accounts (budget-friendly).
6. **Dedicated About ToolsHub Pro Section (`#about-toolshub`)**:
   - Platform story, 1–30 min turnaround commitment, 99.8% satisfaction, and 24/7 dedicated support.

---

## ⚡ Instant Browser Preview (Zero Installation Needed)

You can run and test the complete web application right now in your browser:
1. Open Windows File Explorer and navigate to:
   `C:\Users\intis\.gemini\antigravity\scratch\toolshub\`
2. Double-click **`live-preview.html`** (or drag it into Google Chrome / Edge).
3. Experience all features:
   - Toggle **Dark Mode 🌙 / Light Mode ☀️**.
   - Switch currency between **৳ BDT** and **$ USD**.
   - Use the **Tools & Categories Dropdown** and live Search.
   - Select **Shared** or **Personal** account variations.
   - Add tools to cart and checkout with **bKash**, **Nagad**, or **Binance Pay (USDT)** with TrxID.
   - View your order in the **Client Area**.
   - Access the **Secret Admin Panel** (Passcode: `admin789`), approve the TrxID, and watch the credentials unlock immediately in the Client Area!

---

## 🌐 How to Deploy Live to Vercel (toolshub.vercel.app)

Deploying to Vercel is 100% free and takes under 3 minutes:

### Step 1: Push Code to GitHub
```bash
cd C:\Users\intis\.gemini\antigravity\scratch\toolshub
git init
git add .
git commit -m "ToolsHub Pro - English Release with Theme Switcher & Hidden Admin"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/toolshub.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [Vercel.com](https://vercel.com) and click **"Add New Project"**.
2. Select your `toolshub` GitHub repository and click **"Import"**.
3. Framework Preset: **Next.js** is automatically detected.
4. Click **"Deploy"** — your live site will be ready at `toolshub.vercel.app` in under 60 seconds!

### Step 3: Supabase Cloud Database (Optional)
1. In [Supabase.com](https://supabase.com), paste the SQL code from [`supabase_schema.sql`](./supabase_schema.sql) into the SQL Editor and click **Run**.
2. Add your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to Vercel Environment Variables.
