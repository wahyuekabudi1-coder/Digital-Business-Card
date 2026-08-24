# Smart Journey — Digital Business Card

Digital business card for **Wahyu Eka Budi Tania** (Founder & CEO, Smart Journey / PT. SAWAH JAYA TRANS).

## 🚀 Deploying to Vercel (100% Ready)

### Option 1: Via GitHub (Recommended)
1. Push this repository to **GitHub / GitLab / Bitbucket**.
2. Go to [Vercel Dashboard](https://vercel.com/new).
3. Click **"Import Project"** and select this repository.
4. Vercel will automatically detect the settings from `vercel.json` and `package.json`:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click **"Deploy"**.

---

### Option 2: Via Vercel CLI
If you have the Vercel CLI installed:
```bash
npm install -g vercel
vercel
```
For production deployment:
```bash
vercel --prod
```

---

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Test production build
npm run build
npm run preview
```

---

## 📁 Key Features & Configuration
- **Vercel Config**: `vercel.json` included with SPA fallback routing and optimized asset caching.
- **Fast Build**: Vite + React + Tailwind CSS with minified production bundles.
- **PWA & SEO Ready**: Includes `manifest.json`, `robots.txt`, `sitemap.xml`, OpenGraph meta tags, and structured schema data.
- **WeChat Integration**: Direct barcode modal display using `wechat-qr.jpeg`.
- **vCard Export**: Direct contact saving (`Save Contact`) supporting phone, email, website, and company details.
