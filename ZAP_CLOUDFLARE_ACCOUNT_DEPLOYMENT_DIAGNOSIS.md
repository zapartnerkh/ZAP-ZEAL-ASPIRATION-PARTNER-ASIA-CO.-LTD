# ZAP Cloudflare Two-Account Deployment Diagnosis

**Project:** `D:\WORK_ZAP\zap-website`  
**GitHub Branch:** `main` (latest commit checked: `35f1164`)  
**Remote Repo:** `https://github.com/hamsokhoeurn3-byte/ZAP-ZEAL-ASPIRATION-PARTNER-ASIA-CO.-LTD..git`  
**Audit Mode:** Read-only inspection (no source files, DNS, or Cloudflare settings modified)

---

## Executive Summary

- **Deployment Method Used:** **Cloudflare Workers Builds** (Cloudflare's native GitHub integration configured inside the Cloudflare Dashboard), **not** GitHub Actions.
- **Which Account GitHub Currently Deploys To:** **Account 1** (your old testing account), via its active Cloudflare Workers Builds GitHub connection.
- **Why Account 2 Is Not Updating:** Account 2 (`zeal-aspiration-partner.workers.dev`) either has no active **Workers Builds** GitHub trigger connected to the current repository + `main` branch, its GitHub App permission was not granted to the transferred repository, or its build configuration is paused/failing.
- **Live Verification:** Read-only HTTP checks on Account 2 (`https://zap-zeal-aspiration-partner-asia-co--ltd.zeal-aspiration-partner.workers.dev`) confirm it is still serving an older build (`sitemap.xml` has `171` URLs instead of `147`, `/ja/service-tours` does not yet show `9時間`, and `/ja/contact` does not yet have `<h1>お問い合わせ</h1>`).

---

## 1. `wrangler.toml` Inspection (`account_id` & Worker Name)

File inspected: `wrangler.toml` (lines 1–14)

```toml
name = "zap-zeal-aspiration-partner-asia-co--ltd"
main = ".open-next/worker.js"
compatibility_date = "2025-05-05"
compatibility_flags = ["nodejs_compat"]

[assets]
directory = ".open-next/assets"
binding = "ASSETS"

[vars]
NEXT_PUBLIC_SITE_URL = "https://zapartner.com"

[observability]
enabled = true
```

### Findings
- **`account_id` is NOT configured** in `wrangler.toml`.
  - This is actually **good** when deploying to two separate Cloudflare accounts via Cloudflare Workers Builds, because hardcoding Account 1's `account_id` would block or misroute Account 2's builds.
- **Worker `name`:** `zap-zeal-aspiration-partner-asia-co--ltd`.
  - This **matches** the company Worker subdomain on Account 2: `zap-zeal-aspiration-partner-asia-co--ltd.zeal-aspiration-partner.workers.dev`.
  - Note: A live check on `https://zap-zeal-aspiration-partner-asia-co--ltd.hamsokhoeurn3.workers.dev` returned HTTP `404` (so Account 1 either uses a different Worker name/subdomain now or has `workers.dev` disabled).
- **`[env.*]` environments:** None are defined in `wrangler.toml`.

---

## 2. `package.json` Deployment Scripts Inspection

File inspected: `package.json` (lines 6–14, 22–28)

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "build:worker": "opennextjs-cloudflare build",
  "start": "next start",
  "preview": "opennextjs-cloudflare build && opennextjs-cloudflare preview",
  "deploy": "opennextjs-cloudflare build && opennextjs-cloudflare deploy",
  "upload": "opennextjs-cloudflare build && opennextjs-cloudflare upload",
  "convert:content": "node scripts/convert-html-to-js.js"
}
```

### Findings
- Deployment uses `@opennextjs/cloudflare` (`^1.20.19`) and `wrangler` (`^4.0.0`).
- Running `npm run deploy` locally deploys using whichever Cloudflare account is currently logged into Wrangler (`npx wrangler whoami`) or set via `CLOUDFLARE_ACCOUNT_ID`.
- These scripts do **not** contain any hardcoded account IDs or credentials, and they do **not** run automatically on `git push` unless invoked by a CI runner (Cloudflare Workers Builds or GitHub Actions).

---

## 3. `.github/workflows/` Inspection

- Checked `.github` directory: **Does NOT exist** (`Test-Path ".github"` → `False`).
- Checked entire repository for `.yml` / `.yaml` workflow files: **None found**.
- **Conclusion:** GitHub Actions is **not** being used.

---

## 4. Deployment Method & Credentials Check

- **Deployment Method:** **Cloudflare Workers Builds** (Cloudflare's built-in GitHub integration in the Cloudflare Dashboard).
- **Environment / Credential Check:**
  - `.env.local` only contains `N8N_WEBHOOK_URL` (no `CLOUDFLARE_ACCOUNT_ID` or `CLOUDFLARE_API_TOKEN`).
  - `.env.example` only lists `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` and `N8N_WEBHOOK_URL`.
  - No Account 1 IDs, API tokens, or credentials exist anywhere in the repository files.
- **Why Account 1 Updates on `git push`:**
  - Account 1's Cloudflare Worker still has an active GitHub **Workers Builds** trigger subscribed to pushes on `main` for this repository.

---

## 5. Exact Configuration Needed to Deploy `main` to Account 2

Because `wrangler.toml` already has the correct Worker name (`zap-zeal-aspiration-partner-asia-co--ltd`), `main = ".open-next/worker.js"`, `[assets] directory = ".open-next/assets"`, and `NEXT_PUBLIC_SITE_URL = "https://zapartner.com"`, **no changes to `wrangler.toml` are required** for Cloudflare Workers Builds on Account 2.

Instead, the fix is in **Cloudflare Dashboard (Account 2)** and **GitHub App permissions**:

### Step-by-Step Fix for Account 2 (Cloudflare Workers Builds)
1. **Verify GitHub App Access (in GitHub):**
   - Go to the company GitHub account → **Settings → Applications → Installed GitHub Apps → Cloudflare Workers and Pages**.
   - Ensure the repository `ZAP-ZEAL-ASPIRATION-PARTNER-ASIA-CO.-LTD.` is included under **Repository access**.
2. **Connect / Check Workers Builds on Account 2 (in Cloudflare Dashboard):**
   - Log in to **Account 2** (the company Cloudflare account).
   - Open **Workers & Pages** → select the Worker **`zap-zeal-aspiration-partner-asia-co--ltd`**.
   - Go to **Settings → Builds** (or **Build & Deploy / Git Integration**).
   - Connect (or reconnect) the GitHub repository **`ZAP-ZEAL-ASPIRATION-PARTNER-ASIA-CO.-LTD.`** and set:
     - **Production branch:** `main`
     - **Build command:** `npx opennextjs-cloudflare build` (or `npm run build:worker`)
     - **Deploy command:** `npx opennextjs-cloudflare deploy` (or `npx wrangler deploy`)
     - **Root directory:** `/` (blank / repo root)
   - Check **Settings → Variables and Secrets** in Account 2's Worker and confirm any required runtime/build variables (e.g., `N8N_WEBHOOK_URL`, `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`) are configured there.
3. **Trigger a Build & Verify:**
   - Click **Retry build** / **Deploy** in Account 2 (or push a small commit to `main`).
   - Confirm commit `35f1164` builds and deploys cleanly, and verify:
     - `https://zap-zeal-aspiration-partner-asia-co--ltd.zeal-aspiration-partner.workers.dev/sitemap.xml` shows `147` URLs.
     - `/ja/service-tours` shows `9時間`.
     - `/ja/contact` has `<h1 ...>お問い合わせ</h1>`.

*(Optional alternative: If you ever prefer GitHub Actions instead of Cloudflare Workers Builds, you would add `.github/workflows/deploy.yml` using `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` from Account 2 stored in GitHub Repository Secrets — keeping `wrangler.toml` without `account_id`.)*

---

## 6. How to Preserve Account 1 for Testing While Deploying Production (`main`) to Account 2

You can safely keep **Account 1** for testing and **Account 2** for production without disconnecting Account 1 right away:

- **Option A (Recommended — Branch Separation via Workers Builds):**
  1. In **Account 2** (Company Production): set **Production branch = `main`**. Every push to `main` deploys to the company Worker (`zapartner.com` after migration).
  2. In **Account 1** (Old Testing Account): change its **Production/Watched branch** from `main` to a separate testing branch (e.g. `staging` or `dev`), **or** pause automatic builds on `main` in Account 1.
  - This keeps Account 1 intact for testing without competing with `main` production deployments or consuming builds unnecessarily.
- **Option B (Keep Both Watching `main` Temporarily):**
  - Both Account 1 and Account 2 can actually have Workers Builds connected to `main` at the same time (Cloudflare allows a GitHub repo to be connected to Workers in two accounts as long as the GitHub App is authorized for the repo). However, **Option A (using a `staging` branch on Account 1 and `main` on Account 2)** is cleaner and avoids confusion after `zapartner.com` goes live.

---

## 7. Manual Checklist for Both Cloudflare Accounts

### Check in Account 1 (Old Testing Account)
- [ ] **Workers & Pages → [Your Worker] → Settings → Builds:** See which GitHub repo and branch (`main`) are currently connected.
- [ ] Decide whether to switch Account 1's watched branch to a `staging` branch or pause its `main` auto-builds after Account 2 is confirmed working.

### Check in Account 2 (New Company Account)
- [ ] **Workers & Pages → `zap-zeal-aspiration-partner-asia-co--ltd` → Settings → Builds:**
  - Is GitHub connected?
  - Is it pointing to the **company GitHub repository** (not an old fork/repo)?
  - Is **Production branch** set to `main`?
  - Are **Build command** (`npm run build:worker`) and **Deploy command** (`npx wrangler deploy`) configured?
  - Are there any failed build logs in **Deployments**?
- [ ] **Workers & Pages → `zap-zeal-aspiration-partner-asia-co--ltd` → Settings → Variables and Secrets:**
  - Confirm `NEXT_PUBLIC_SITE_URL` (`https://zapartner.com`), `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, and `N8N_WEBHOOK_URL` are set.
- [ ] **GitHub → Settings → Applications → Cloudflare Workers and Pages:**
  - Confirm Account 2's Cloudflare GitHub App has access to the repository.
