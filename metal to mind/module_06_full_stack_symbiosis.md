# IMP 06: The Full-Stack Symbiosis (Next.js & Server Components)

> "The server vs client divide is artificial. It's all just one tree."

## 1. The Whole Game: Blurring the Line
In Module 5, your React app was empty until the JavaScript loaded (Client-Side Rendering). This hurts SEO and initial load speed.
In Module 6, we introduce **Next.js**. We effectively "run React on the server" to send HTML immediately.
But it goes deeper. With **React Server Components (RSC)**, your backend logic (database queries) can live *inside* your UI components. The API layer you built in Module 3 starts to disappear, merging into the frontend.

## 2. The Project: "The Universal Storefront"
**Goal:** Build an E-commerce Product Page that loads instantly, indexes perfectly on Google, and handles dynamic inventory.

### Phase A: The Hybrid (SSR & SSG)
*   **Task:** Build a generic "Product Details" page.
*   **The Experiment:**
    *   **SSR (Server-Side Rendering):** Fetch price on every request (fresh data, slower).
    *   **SSG (Static Site Generation):** Build the page once at deploy time (instant speed, stale data).
    *   **ISR (Incremental Static Regeneration):** The best of both worlds. Update the static page every 60 seconds.

### Phase B: The Mutation (Server Actions)
*   **Task:** Add an "Add to Cart" button.
*   **The Old Way:** Create an API route `POST /api/cart`. `fetch()` it from the component.
*   **The Next.js Way:** Write a **Server Action** function directly in the component file.
*   **The Magic:** Experience "Optimistic UI" - update the Cart number instantly before the server responds.

### Phase C: The Speed (Core Web Vitals)
*   **Task:** Optimize for the "Green Score" in Lighthouse.
*   **LCP (Largest Contentful Paint):** Optimize your Hero image (Next/Image).
*   **CLS (Cumulative Layout Shift):** Reserve space for ads/images so the text doesn't lose its place.
*   **The Edge:** Deploy Middleware to rewrite URLs based on the user's geolocation (Edge Functions).

## 3. The Stack (Tiered Resources)

> **Note:** Search for the specific Titles/Authors listed below to find the content.

### 🟢 Tier 1: Intuition (Mental Models)
*   **Video:** "React Server Components Explained" by **Fireship**.
    *   *Why:* Quickest way to understand the "Why" behind RSC.
*   **Video:** "Optimizing Core Web Vitals" by **Google Chrome Developers**.
    *   *Why:* Understand how Google judges your site's speed.
*   **Article:** "A Complete Guide to Next.js Data Fetching" (Search for recent guides 2024+).
    *   *Why:* Distinguish between `fetch`, `cache`, and `revalidate`.

### 🟡 Tier 2: Implementation (How-To)
*   **Docs:** "Next.js App Router Documentation".
    *   *Why:* The App Router is a paradigm shift. Read "Fetching", "Caching", and "Server Actions".
*   **Guide:** "Vercel SDK for AI" (Optional look ahead).
    *   *Why:* See how Next.js integrates with streaming AI responses.
*   **Tool:** "PageSpeed Insights" (Google).
    *   *Why:* The scoreboard for your project.

### 🔴 Tier 3: Research (The Source of Truth)
*   **RFC:** [React Server Components RFC](https://github.com/reactjs/rfcs/blob/main/text/0188-server-components.md)
    *   *Why:* Understand the architectural decision to split components into ".server.js" and ".client.js" (conceptually).
*   **Spec:** [HTTP Caching (RFC 7234)](https://datatracker.ietf.org/doc/html/rfc7234)
    *   *Why:* Next.js's entire caching strategy is built on top of standard HTTP headers (`Cache-Control`, `Stale-While-Revalidate`).
*   **Paper/Docs:** [Largest Contentful Paint (LCP)](https://web.dev/articles/lcp)
    *   *Why:* The mathematical definition of "Load Speed" according to Google.

## 4. Socratic Questions (Prove You Know It)
*   Why can't you use `useState` or `useEffect` in a Server Component?
*   If you deploy a Static Site (SSG), how does it handle a database change? Does the user see the new data?
*   What is "Hydration"? Why do you see a "Hydration Mismatch" error if your HTML doesn't match your JS?
*   How does `revalidatePath()` work in a Server Action?
*   Why is `next/image` better than a standard `<img>` tag? (Hint: Layout Shift).
