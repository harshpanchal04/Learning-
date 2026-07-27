# IMP 04: The Secure Gatekeeper (Identity & Security)

> "Security is not a feature you add at the end. It is a mindset you start with."

## 1. The Whole Game: Protection First
In Module 3, you built an API that accepts data. But right now, *anyone* can delete your database.
We do not use "magical auth libraries" like Firebase Auth or Clerk yet. We must build the lock ourselves to understand how the tumbler works.
You will learn that "Logging In" is just exchanging a permanent secret (password) for a temporary secret (token).

## 2. The Project: "The OIDC Auth Service"
**Goal:** Build a standalone Microservice dedicated entirely to Identity Management. It issues tokens; the other APIs just verify them.

### Phase A: The Vault (Passwords & Hashing)
*   **Concept:** Storing passwords in plain text is criminal.
*   **Task:** Implement `bcrypt` or `argon2`.
*   **Mechanism:** Learn about "Salting" and "Peppering". Why does the same password result in different hashes?
*   **Attack:** Attempt a "Rainbow Table" attack on your own old database (hypothetically) to see why MD5 is dead.

### Phase B: The Passport (Stateless Auth & JWT)
*   **Task:** Create a login route that returns a **JSON Web Token (JWT)**.
*   **Anatomy:** Manually decode the base64 string to see the Header, Payload, and Signature.
*   **Verification:** Write a Middleware that checks the signature of the JWT on every protected route.
*   **Storage:** The eternal debate: `localStorage` vs `HttpOnly Cookies`. Implement the Cookie approach for XSS protection.

### Phase C: The Bouncer (RBAC & Authorization)
*   **Task:** Add a `role` field to your User schema (`USER`, `ADMIN`).
*   **Logic:** Create a `requireRole('ADMIN')` middleware.
*   **The Flow:** User logs in -> gets JWT with `role: admin` -> sends JWT -> Server reads role -> Grants access.

## 3. The Stack (Tiered Resources)

> **Note:** Search for the specific Titles/Authors listed below to find the content.

### 🟢 Tier 1: Intuition (Mental Models)
*   **Video:** "OAuth 2.0 and OpenID Connect (in plain English)" by **Nate Barbettini**.
    *   *Why:* The absolute best explanation of the modern auth landscape.
*   **Video:** "Session vs Token Authentication" by **Hussein Nasser**.
    *   *Why:* Understand the trade-offs between stateful and stateless.
*   **Article:** "Salted Password Hashing - Doing it Right" by **CrackStation**.
    *   *Why:* Explains the math behind why we salt.

### 🟡 Tier 2: Implementation (How-To)
*   **Guide:** "OWASP Authentication Cheat Sheet".
    *   *Why:* The industry standard safety manual. NEVER deviate from OWASP.
*   **Docs:** "jsonwebtoken" (npm package) Documentation.
    *   *Why:* Learn how to sign and verify standard tokens.
*   **Tutorial:** "Implement HttpOnly Cookies with Node.js" (Search for generic guides).
    *   *Why:* Critical for XSS prevention.

### 🔴 Tier 3: Research (The Source of Truth)
*   **RFC 7519:** [JSON Web Token (JWT)](https://datatracker.ietf.org/doc/html/rfc7519)
    *   *Focus:* Read Section 3 (JSON Web Token Structure). Understand that JWTs are *not* encrypted by default, only signed.
*   **Paper:** [Zanzibar: Google’s Consistent, Global Authorization System](https://research.google/pubs/pub48190/)
    *   *Focus:* Read the Abstract and Introduction. This is how the big players handle "Who can see this document?" at scale.
*   **RFC 6749:** [The OAuth 2.0 Authorization Framework](https://datatracker.ietf.org/doc/html/rfc6749)
    *   *Focus:* Section 1.2 "Protocol Flow". The map of the territory.

## 4. Socratic Questions (Prove You Know It)
*   If a hacker steals your JWT, what can they do? How do you revoke it if it's stateless? (Hint: You can't easy way).
*   Why is `MD5` considered broken, but `Bcrypt` is still good? What is "Work Factor"?
*   What is the difference between *Authentication* (Who are you?) and *Authorization* (What can you do?)?
*   Why should you never store a JWT in `localStorage`? (Hint: XSS).
*   In the Google Zanzibar model, what is a "Tuple"?
