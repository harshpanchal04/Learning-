# IMP 01: The First Footprint (Infrastructure & The Internet)

> "The cloud is just someone else's computer. The internet is just a wire."

## 1. The Whole Game: Why This First?
Most courses treat "deployment" as an afterthought—something you do after 6 months of coding. We do it **Day 1**.
Why? Because until your code runs on a server that isn't `localhost`, you haven't built anything; you've just typed text.
In this module, we strip away the magic. We will not use drag-and-drop website builders. We will use the **Terminal**, **Git**, and **DNS records**. You will learn how the internet actually works by forcing it to acknowledge your existence.

## 2. The Project: "The Digital Business Card"
**Goal:** Create a personal landing page and make it accessible at a custom domain (e.g., `yourname.dev`) globally.

### Phase A: The Black Box (Terminal)
*   **Do not touch the mouse.** Open your terminal.
*   **Navigation:** Navigate the file system using only `cd`, `ls`, `mkdir`, `touch`.
*   **Creation:** Create a file `index.html` using a CLI editor (like `nano` or just `echo`).
*   **Content:** A simple semantic HTML structure with your name and links.

### Phase B: The Time Machine (Git)
*   **Init:** Initialize a git repository.
*   **States:** Understand the "Three States": Working Directory, Staging Area, Commit History.
*   **Push:** Push this code to GitHub.

### Phase C: The Launch (Deployment & DNS)
*   **PaaS:** Connect your GitHub repo to a PaaS (Vercel or Netlify).
*   **The Crux:** Buy a cheap domain (or use a free one).
*   **The Task:** Log into your Registrar (Namecheap/GoDaddy/Cloudflare). Manually configure the **DNS Records**:
    *   **A Record:** Pointing your root domain (`@`) to the server's IP.
    *   **CNAME Record:** Pointing `www` to the domain.
*   **Propagation:** Wait for it. Use `dig` or `nslookup` in the terminal to watch the DNS resolve in real-time.

## 3. The Stack (Tiered Resources)

> **Note:** Search for the specific Titles/Authors listed below to find the content.

### 🟢 Tier 1: Intuition (Mental Models)
*   **Video:** "How the Internet Works in 5 Minutes" by **Aaron Titus**.
    *   *Why:* Creates the mental map of "Clients" and "Servers".
*   **Video:** "DNS Explained" by **ByteByteGo**.
    *   *Why:* Excellent visual on how a URL turns into an IP address.
*   **Guide:** "The Git Parable" by **Tom Preston-Werner**.
    *   *Why:* Before learning commands, learn *why* git exists.

### 🟡 Tier 2: Implementation (How-To)
*   **Interactive:** "Learn Git Branching" (Search for the website).
    *   *Why:* The definitive interactive game to master Git visualization.
*   **Docs:** "MDN Getting started with the Web".
    *   *Why:* The gold standard for HTML basics.
*   **Tool:** "Dig Web Interface" (Google Admin Toolbox).
    *   *Why:* Use this to debug your DNS records.

### 🔴 Tier 3: Research (The Source of Truth)
*   **RFC 1034:** [Domain Names - Concepts and Facilities](https://datatracker.ietf.org/doc/html/rfc1034)
    *   *Focus:* Section 2 (Introduction) and Section 4 (Name Servers). Understand that DNS is a distributed database.
*   **RFC 1035:** [Domain Names - Implementation](https://datatracker.ietf.org/doc/html/rfc1035)
    *   *Focus:* The structure of the "A Record".
*   **Paper:** "The Design of the UNIX Operating System (The File System)"
    *   *Focus:* Optional deep dive into why `ls` and `cd` work the way they do (Everything is a file).

## 4. Socratic Questions (Prove You Know It)
*   When you type `google.com` and hit enter, what is the *exact* first thing your browser does? (Hint: It doesn't ask Google).
*   Why do we need a CNAME record? Why can't we just use A records for everything?
*   What is the difference between `git add` and `git commit`? Why is there an intermediate step?
*   If you delete a file in your file system, how does Git know?
*   What is `127.0.0.1` and why is there no place like it?
