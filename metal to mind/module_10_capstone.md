# IMP 10: CAPSTONE ("The Gauntlet")

> "Tutorial hell ends when you build something without a guide. This is that moment."

## 1. The Whole Game: Integration
You have learned the pieces: Deployment, Node, DBs, Auth, React, Next.js, Real-time, AI, and DevOps.
Now, you must assemble them.
This Capstone is not a "todo list app". It is a **Business-in-a-Box**. It requires **Multi-Tenancy** (serving multiple companies from one DB), **Billing** (handling money), and **Background Jobs** (reliability).

## 2. The Project: "The Enterprise Form Builder"
**Goal:** Build a Typeform/Google Forms competitor.
**The Twist:** It must be **AI-Powered** (generate forms from prompts) and **Real-Time** (live analytics).

### Phase A: The Core (Architecture & Multi-Tenancy)
*   **Requirement (Module 3, 4, 6):**
    *   Authentication (NextAuth/Auth.js).
    *   **Organizations:** Users can belong to multiple "Teams".
    *   **The Schema:** Every single database query must filter by `organization_id`. One slip-up allows Company A to see Company B's forms.
*   **Tech:** Next.js App Router, Postgres (Drizzle/Prisma), Tailwind.

### Phase B: The Engine (Form Builder & AI)
*   **Requirement (Module 5, 8):**
    *   **Drag-and-Drop UI:** A complex React interactive interface (dnd-kit).
    *   **AI Generator:** A text input "Build me a survey for a wedding" -> LLM Generates the JSON Schema -> UI renders it.
    *   **Validation:** Use Zod to validate the JSON schema of the form *and* the user responses.

### Phase C: The Scale (Real-Time & Workers)
*   **Requirement (Module 7):**
    *   **Live View:** When a user submits a form, the Admin's analytics dashboard updates *instantly* (WebSockets/Pusher).
*   **Requirement:**
    *   **Export:** "Download all 50,000 responses as CSV".
    *   *Constraint:* You cannot do this in the API route (it will time out). You must offload it to a **Background Worker** (BullMQ/Inngest/Redis) and email the user when done.

### Phase D: The Production (DevOps & Money)
*   **Requirement (Module 9, 1):**
    *   **Stripe Integration:** Gated features behind a Subscription (Webhooks required).
    *   **Deployment:** Dockerize the App. Deploy the Next.js frontend and the separate Worker Service.
    *   **Monitoring:** Set up Alerts (Sentry/OpenTelemetry). If the AI API fails, you should know before the user tweets about it.

## 3. The Stack (Tiered Resources)

> **Note:** Search for the specific Titles/Authors listed below to find the content.

### 🟢 Tier 1: Intuition (Mental Models)
*   **Video:** "SaaS Architecture Explained" by **ByteByteGo**.
    *   *Why:* Understand Multi-Tenancy (Row-level Security vs Separate Schemas).
*   **Article:** "Falsehoods Programmers Believe About Emails/Time/Money".
    *   *Why:* Handling payments and dates is harder than complex algorithms.

### 🟡 Tier 2: Implementation (How-To)
*   **Guide:** "Build a Multi-Tenant App with Next.js" (Search for Vercel Guides).
    *   *Why:* Standard patterns for `[domain]` routing (e.g., `company-a.myapp.com`).
*   **Docs:** "Stripe Documentation (Billing)"
    *   *Why:* The gold standard. Read about "Webhooks" and "Customer Portals".
*   **Docs:** "BullMQ / Inngest Documentation".
    *   *Why:* Learn how to create a durable job queue.

### 🔴 Tier 3: Research (The Source of Truth)
*   **Paper:** [The Google File System](https://research.google.com/archive/gfs-sosp2003.pdf) (Optional).
    *   *Why:* Understand how massive data is handled (relevant if you are building the "Export CSV" feature for millions of rows).
*   **Standard:** [Idempotency Key (IETF Draft)](https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-idempotency-key-header-00)
    *   *Why:* Crucial for payments. If the user clicks "Pay" twice, they should only be charged once.

## 4. Socratic Questions (Prove You Know It)
*   How do you ensure that a user from 'Organization A' cannot guess the ID of a form in 'Organization B' and access it? (Hint: UUIDs are not enough for security).
*   Why *must* Stripe Webhooks be verified with a signature?
*   If your Docker container restarts while processing a "CSV Export" job, what happens? How does the Queue handle this?
*   What is "Eventual Consistency" in the context of your analytics dashboard?
