# Immi Way Migration Services

Website for **Immi Way Migration Services** (`immiway.com.au`), operated by Registered Migration Agent **Sandip Patel (MARN 2619660)**.

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **Typography**: `Plus Jakarta Sans` & `Inter` via `next/font/google`
- **Icons & Motion**: `lucide-react`, `framer-motion` (respects `prefers-reduced-motion`)
- **Forms & Validation**: `react-hook-form`, `zod`, `@hookform/resolvers`
- **Email Delivery**: `resend`

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your Resend API key:
   ```bash
   cp .env.example .env.local
   ```
   Required variables:
   - `RESEND_API_KEY`: Your Resend API key from [resend.com](https://resend.com/api-keys)
   - `RESEND_FROM_EMAIL`: Verified sender address in Resend (e.g. `"Immi Way Website <noreply@immiway.com.au>"`)
   - `ENQUIRY_TO_EMAIL`: Destination inbox (`info@immiway.com.au`)
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Run lint and production build:
   ```bash
   npm run lint && npm run build
   ```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket (`.env.local` is gitignored and will not be committed).
2. Import the project in [Vercel](https://vercel.com/new).
3. Add the environment variables (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `ENQUIRY_TO_EMAIL`) in **Project Settings → Environment Variables**.
4. Deploy. Once live, add your custom domain `immiway.com.au` in **Project Settings → Domains** and verify your sending domain in Resend.
