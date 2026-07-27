# IMP 02: The Soft Metal (Node.js & Networking)

> "If you cannot create a server without a framework, you do not understand the server."

## 1. The Whole Game: Why This Next?
In Module 1, you learned how computers *find* each other (DNS). Now, you must learn how they *talk* to each other.
Most bootcamps immediately hand you `Express.js`. This is a mistake. Express hides the `request` and `response` streams. It hides the buffering. It hides the status codes.
In this module, we go "Bare Metal" (or as close as we can get in JS). We will write a server using only the standard library. You will start to see that "The Internet" is just a lot of strings being sent back and forth.

## 2. The Project: "The Raw HTTP Server"
**Goal:** Build a functional REST API using **only** Node's built-in `http` module. No Express, no Fastify, no external dependencies.

### Phase A: The Handshake (TCP & HTTP)
*   **Task:** Spin up a server on port 3000.
*   **Experiments:**
    *   Send a generic response.
    *   Manually set the `Content-Type` header to `application/json` vs `text/html`. Observe how the browser behaves differently.
    *   **The epiphany:** Realize that "Headers" are just metadata telling the client how to read the body.

### Phase B: The Router (Parsing Strings)
*   **Task:** Without a router library, you have to do it yourself.
*   Write a `switch` statement based on `req.url` and `req.method`.
    *   `GET /users` -> Returns JSON list.
    *   `POST /users` -> Accepts data.
*   **The pain:** You will manually have to buffer the data chunks from the `req` stream to read the POST body. *This is critical learning.*

### Phase C: The Status Codes
*   **Task:** Handle errors properly.
    *   If the URL doesn't exist, manually write `res.statusCode = 404`.
    *   If the JSON body is malformed, write `400`.
    *   If the server explodes, write `500`.

## 3. The Stack (Tiered Resources)

> **Note:** Search for the specific Titles/Authors listed below to find the content.

### 🟢 Tier 1: Intuition (Mental Models)
*   **Video:** "What the heck is the event loop anyway?" by **Philip Roberts**.
    *   *Why:* Mandatory viewing. If you don't understand the Event Loop, you cannot write good Node.js.
*   **Article:** "The Node.js Handbook" by **Flavio Copes**.
    *   *Why:* Good high-level overview of the runtime.
*   **Video:** "HTTP/1.1 vs HTTP/2" by **Hussein Nasser**.
    *   *Why:* Understanding the evolution of the protocol.

### 🟡 Tier 2: Implementation (How-To)
*   **Official Docs:** "Node.js HTTP Transaction Guide" (Nodejs.org).
    *   *Why:* The specific guide to `req`, `res`, and streams.
*   **Tutorial:** "Build a RESTful API with Node.js only" (Search for similar titles on Dev.to or Medium).
    *   *Why:* A practical guide to the project.

### 🔴 Tier 3: Research (The Source of Truth)
*   **RFC 7230:** [Hypertext Transfer Protocol (HTTP/1.1) - Message Syntax and Routing](https://datatracker.ietf.org/doc/html/rfc7230)
    *   *Focus:* Read Section 3 (Message Format). See how the start-line, headers, and body are actually structured in the text protocol.
*   **RFC 7231:** [Semantics and Content](https://datatracker.ietf.org/doc/html/rfc7231)
    *   *Focus:* Section 6 (Response Status Codes). Stop guessing which status code to use. Read the definitions.
*   **Source Code:** [Node.js `lib/http.js`](https://github.com/nodejs/node/blob/main/lib/http.js)
    *   *Why:* Glance at the actual JavaScript that powers the internet.

## 4. Socratic Questions (Prove You Know It)
*   Why does Node.js need to "buffer" the request body? Why isn't it just *there*?
*   What is the visual difference between a `401 Unauthorized` and a `403 Forbidden`?
*   How does the Single Threaded Event Loop handle 10,000 concurrent requests without blocking? (Explain "Non-blocking I/O" to a 5-year-old).
*   If you don't send a `Content-Type` header, what does the browser assume?
*   What actually happens if you never call `res.end()`?
