# The Whole Game Curriculum: From Metal to Intelligence

> "We do not start with the rules of grammar; we start with the urgency of communication."

This curriculum is architected to teach **in context**. We do not learn "what a generic array is" until we need to store a list of users. We do not learn "what IP/DNS is" until we are frustrated that no one can visit the server we just built.

## 🗺️ PHASE 1: The Architecture (Table of Contents)

### 🟢 EPIC 1: The First Footprint (Deployment & Infrastructure)
**The Hook:** You cannot be a full-stack engineer if you cannot ship. We start at the end: Deployment.
**The Project:** "The Digital Business Card." Deploy a semantic HTML/CSS site to the cloud *without* a browser (using Terminal basics), then configure a custom Domain and DNS manually to understand how the internet allows computers to find each other.
**Core Concepts:**
- Internet Architecture (IPs, Ports, ISPs)
- DNS Hierarchy (A Records, CNAMEs, Resolvers)
- The Terminal & Basic Linux Commands
- Version Control (Git/GitHub)
- CI/CD Basics (Vercel/Netlify)

### 🟡 EPIC 2: The Soft Metal (Runtime & Networking)
**The Hook:** Browsers are just one client. To understand the web, we must become the server.
**The Project:** "The Raw HTTP Server." Build a web server *without* frameworks (using raw Node.js `http` module). Manually parse strings to understand how HTTP is just text over a wire.
**Core Concepts:**
- Node.js Runtime & Architecture (Event Loop)
- TCP/IP vs UDP (Reliability vs Speed)
- HTTP Protocols (1.1, 2, 3), Headers, & Methods
- Data Serialization (JSON/Buffering)
- Asynchronous Programming (Promises/Async-Await)

### 🟠 EPIC 3: The API Economy (Logic, Types, & Persistence)
**The Hook:** A server that forgets everything remains a toy. We need logic and memory.
**The Project:** "The API-First CMS." Build a strongly-typed REST API that handles content creation, reading, and storage.
**Core Concepts:**
- Express.js & Middleware patterns
- TypeScript (Generics, Interfaces, Zod Validation)
- Database Fundamentals (SQL vs NoSQL, Postgres/Mongo)
- ORMs (Drizzle/Prisma) & Data Modeling
- File I/O & Streams

### 🔴 EPIC 4: The Gatekeeper (Identity & Security)
**The Hook:** The internet is a hostile place. You are responsible for user safety.
**The Project:** "The OIDC Auth Service." A standalone authentication microservice implementing rotation, hashing, and RBAC.
**Core Concepts:**
- Cryptography Basics (Hashing, Salting, Bcrypt)
- Stateless Auth (JWT, JWKS)
- OAuth 2.0 & OIDC Flows
- Rate Limiting Strategies
- Google Zanzibar Authorization Model (Research Deep Dive)

### 🟣 EPIC 5: The Interface (Modern Frontend Engineering)
**The Hook:** Users judge the engine by the paint job. Speed and interactivity are features.
**The Project:** "The Reactive Dashboard." A high-performance dashboard consuming your API.
**Core Concepts:**
- The DOM & Browser Internals
- React Fundamentals (Virtual DOM, Reconciliation)
- Hooks & State Management (Context, Reducers)
- Performance (Memoization, Suspense)
- Modern CSS (Flex/Grid/Tailwind)

### 🔵 EPIC 6: The Full Stack Symbiosis (Meta-Frameworks)
**The Hook:** The divide between frontend and backend is collapsing.
**The Project:** "The Universal Storefront." A completely server-rendered e-commerce site with optimistic mutations and edge caching.
**Core Concepts:**
- Next.js Mechanics (SSR, SSG, ISR, PPR)
- Server Actions & RPC
- Caching Strategies & CDNs
- SEO & Accessibility (Semantic Web)
- Monorepos (Turborepo)

### 🟤 EPIC 7: The Pulse (Real-Time & Distributed Systems)
**The Hook:** The world doesn't wait for a page refresh.
**The Project:** "The Collaborative Editor." A Google Docs-style real-time text editor.
**Core Concepts:**
- WebSockets vs Server-Sent Events vs Polling
- Redis (Pub/Sub, Caching, Streams)
- Message Queues (Kafka basics)
- Distributed Locks & Consistency
- High Throughput Architecture

### ⚫ EPIC 8: The Operations (DevOps & Observability)
**The Hook:** "It works on my machine" is not a business strategy.
**The Project:** "The Cloud Cluster." Containerize your services and deploy them to a VPC.
**Core Concepts:**
- Docker & Containerization
- AWS Core Services (EC2, ALB, Security Groups, CloudFront)
- Logging (Structured Logs) & Tracing (OpenTelemetry)
- Linux Sysadmin Basics
- Nginx/Reverse Proxies

### ⚪ EPIC 9: The Synthetic Mind (AI & Agentic Workflows)
**The Hook:** Software can now think, or at least act like it.
**The Project:** "The AI Code Reviewer." An autonomous agent that listens to GitHub PRs, analyzes code, and comments fix suggestions.
**Core Concepts:**
- LLM Integration (Streaming, Function Calling)
- RAG (Vector Databases, Embeddings)
- Agentic Workflows (Inngest, State Machines)
- Orchestration & Safety

---

### 🎓 CAPSTONE: The "Production Grade" Gauntlet
Combine everything. Build a multi-tenant SaaS with billing, auth, AI, and complex workflows.
