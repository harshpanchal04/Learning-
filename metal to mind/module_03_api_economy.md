# IMP 03: The API Economy (Logic, Types, & Persistence)

> "A server without a database is just a calculator. A server with a database is a business."

## 1. The Whole Game: From Strings to Structures
In Module 2, you moved strings over the wire. Now, we add **Brain (Logic)** and **Memory (Persistence)**.
We introduce **Express.js** not because we can't do it in raw Node, but because we shouldn't reinvent the wheel for standard routing.
We introduce **TypeScript** because in a real API, guessing the shape of `req.body` causes 80% of production bugs.
We introduce **Databases** because restarting the server shouldn't delete your users.

## 2. The Project: "The API-First CMS"
**Goal:** Build a Headless CMS (Content Management System) API. No frontend yet. Just pure JSON power.

### Phase A: The Typed Server (Express + TypeScript)
*   **Task:** Initialize a Project with `npm init`, `tsc --init`.
*   **The Contract:** Define an Interface `Post`.
*   **The Handler:** Create a POST route that accepts data.
*   **The Guard:** Use a runtime validation library (like **Zod**) to ensure the incoming JSON matches your TypeScript Interface. *If it doesn't match, reject it immediately.*

### Phase B: The Memory (Persistence Layers)
*   **Level 1 (The File System):** Store your posts in a `data.json` file. Read/Write to it using `fs`. Realize why this assumes a lock and is bad for concurrency.
*   **Level 2 (The Real DB):** Spin up a **PostgreSQL** instance (via Docker or Neon).
*   **The Abstraction:** Use an ORM (like **Drizzle** or **Prisma**). Define your Schema. Run a Migration.
*   **The Swap:** Change your API code to read from Postgres instead of `data.json`. *Notice how your Route Logic didn't change, only the Service Layer did.*

### Phase C: The Architect (REST Standards)
*   **Task:** Refine your endpoints to be truly RESTful.
    *   `GET /posts?limit=10&page=2` (Pagination)
    *   `PATCH /posts/:id` (Partial Updates)
    *   Proper Status Codes: 201 Created vs 200 OK.

## 3. The Stack (Tiered Resources)

> **Note:** Search for the specific Titles/Authors listed below to find the content.

### 🟢 Tier 1: Intuition (Mental Models)
*   **Video:** What is REST API? by **IBM Technology** (or equivalent high-level overview).
*   **Video:** SQL vs NoSQL Explained by **ByteByteGo**.
*   **Article:** TypeScript for the New Year by **Matt Pocock** (Look for his "Beginner's Guide" content).

### 🟡 Tier 2: Implementation (How-To)
*   **Guide:** Express.js Routing Guide by **Expressjs.com Official Docs**.
*   **Book/Guide:** The TypeScript Handbook by **Microsoft**.
*   **Tool:** Zod Documentation using **Zod.dev**.
*   **Guide:** "PostgreSQL: The World's Most Advanced Open Source Relational Database" - Official Docs.

### 🔴 Tier 3: Research (The Source of Truth)
*   **Paper:** [Architectural Styles and the Design of Network-based Software Architectures](https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm) (Roy Fielding's PhD Dissertation)
    *   *Why?* This IS the definition of REST. Read **Chapter 5**. You will realize that 99% of "REST APIs" are not actually RESTful (HATEOAS).
*   **Standard:** [SQL-92 Standard](http://www.contrib.andrew.cmu.edu/~shadow/sql/sql1992.txt) (or ISO/IEC 9075)
    *   *Why?* To understand that SQL is a standardized language, and how different databases (Postgres, MySQL) implement it differently (ACID properties).
*   **RFC 7159:** [The JavaScript Object Notation (JSON) Data Interchange Format](https://datatracker.ietf.org/doc/html/rfc7159)
    *   *Why?* Understand exactly what is and isn't valid JSON.

## 4. Socratic Questions (Prove You Know It)
*   Why do we need an ORM? Why not just write raw SQL strings in our JavaScript code? (Hint: SQL Injection).
*   What is the difference between `interface` and `type` in TypeScript? When would you use one over the other?
*   Explain "Middleware" in Express to a non-technical person. Is it like a receptionist? A security guard?
*   Why is `PATCH` different from `PUT`?
*   If your database transaction fails halfway through, what happens to the data? (Explain Atomicity).
