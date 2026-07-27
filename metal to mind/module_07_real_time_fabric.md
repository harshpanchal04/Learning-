# IMP 07: The Real-Time Fabric (WebSockets & Redis)

> "HTTP is a handshake. WebSockets are a hug."

## 1. The Whole Game: Breaking the Request-Response Cycle
Up until now, the client had to *ask* for data. "Are there new messages?" "Is the task done?"
This is inefficient (Polling). In the real world, we want the server to *push* updates to us.
We introduce **WebSockets** to create a persistent, bi-directional tunnel.
But a tunnel is just to *one* server. What if you scale to 5 servers? How does Server A tell User on Server B that a message arrived?
Enter **Redis**. The glue that holds distributed real-time systems together.

## 2. The Project: "The Collaborative Editor"
**Goal:** Build a "Google Docs Lite". Multiple users can edit the same text box, and everyone sees the cursor move in real-time.

### Phase A: The Tunnel (Socket.io)
*   **Task:** Spin up a raw Node server (or Next.js custom server).
*   **The Upgrade:** Upgrade the HTTP handshake to a WebSocket connection (`101 Switching Protocols`).
*   **The Event:** Emit a `text-change` event from Client A. Server broadcasts it to Clients B, C, and D.
*   **The Latency:** Measure the round-trip time. It feels instant.

### Phase B: The Message Broker (Redis Pub/Sub)
*   **Problem:** You deploy your app to 2 servers (Container A and Container B).
*   **The Bug:** User 1 (on Server A) types. User 2 (on Server B) sees nothing. Why? Because Server A doesn't know User 2 exists.
*   **The Fix:** Use **Redis Pub/Sub**.
    *   Server A receives message -> Publishes to Redis Channel "editor-updates".
    *   Server B is Subscribed to "editor-updates" -> Receives message -> Pushes to its connected clients.

### Phase C: The Memory (Caching & Streams)
*   **Task:** Keep a history of the chat/edits.
*   **The Tool:** Use **Redis Streams** or a simple Redis List (`LPUSH`).
*   **The Logic:** Don't write every keystroke to Postgres. It's too slow. Write to Redis (RAM), then flush to Postgres every 5 seconds (Write-Behind Caching).

## 3. The Stack (Tiered Resources)

> **Note:** Search for the specific Titles/Authors listed below to find the content.

### 🟢 Tier 1: Intuition (Mental Models)
*   **Video:** "WebSockets vs Long Polling vs Server-Sent Events" by **Hussein Nasser**.
    *   *Why:* Understanding the 3 main ways to do real-time.
*   **Video:** "Redis Crash Course" by **Traversy Media** (or equivalent).
    *   *Why:* Redis is not just a cache. It's a swiss-army knife.
*   **Article:** "How Discord Scored Big with Elixir and Rust" (Optional).
    *   *Why:* Inspiration on how to handle millions of concurrent connections.

### 🟡 Tier 2: Implementation (How-To)
*   **Docs:** "Socket.io Get Started".
    *   *Why:* The standard library for WS in Node. Handles fallbacks automatically.
*   **Guide:** "Rate Limiting your API with Redis" (DigitalOcean/Generic).
    *   *Why:* A practical use case for Redis beyond caching.
*   **Docs:** "Redis Pub/Sub Documentation".
    *   *Why:* Learn the syntax `PUBLISH`, `SUBSCRIBE`.

### 🔴 Tier 3: Research (The Source of Truth)
*   **RFC 6455:** [The WebSocket Protocol](https://datatracker.ietf.org/doc/html/rfc6455)
    *   *Focus:* Section 1.3 (Opening Handshake). See how an HTTP header `Upgrade: websocket` turns into a binary stream.
*   **Standard:** [Server-Sent Events (HTML Standard)](https://html.spec.whatwg.org/multipage/server-sent-events.html)
    *   *Focus:* The `EventSource` interface. A lighter alternative to WebSockets for one-way data.
*   **Whitepaper:** [Dynamo: Amazon’s Highly Available Key-value Store](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) (Optional).
    *   *Focus:* Understanding Consistent Hashing. How do distributed K-V stores (like Redis Cluster) know which node holds the data?

## 4. Socratic Questions (Prove You Know It)
*   Why is a WebSocket connection "Stateful" compared to a REST API? How does this impact auto-scaling?
*   If Redis crashes, what happens to your Pub/Sub messages? (Hint: They are Fire-and-Forget).
*   What is "Head-of-Line Blocking" in HTTP/1.1 and how do WebSockets avoid it?
*   Why would you choose Server-Sent Events (SSE) over WebSockets for a Stock Ticker?
*   Explain the "Thundering Herd" problem when a cache expires.
