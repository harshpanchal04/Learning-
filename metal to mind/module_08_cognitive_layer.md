# IMP 08: The Cognitive Layer (AI & Agents)

> "Software used to be deterministic. Input A always led to Output B. Now, software is probabilistic. That changes everything."

## 1. The Whole Game: From Logic to Intuition
For 7 modules, you built rigid logic. `if (x) { doY() }`.
In Module 8, we introduce the **Stochastic Engine** (The LLM). We are not building "Chatbots". We are building **Intelligent Interfaces**.
You will learn that an "Agent" is just a loop that has permission to call functions.
You will learn that "RAG" is just a search engine that feeds text to a summarizer.

## 2. The Project: "The AI Code Reviewer"
**Goal:** Build a Github Bot that automatically reads a Pull Request, analyzes the code for security flaws, and comments directly on the lines that need fixing.

### Phase A: The Cortex (LLM Integration)
*   **Task:** Integrate OpenAI API (or Anthropic/DeepSeek).
*   **The Problem:** The model hallucinates. It invents libraries that don't exist.
*   **The Fix:** Use **System Prompts** to constrain behavior ("You are a Senior Security Engineer...").
*   **Structured Output:** Force the LLM to return JSON (using Zod schemas), not prose. We need clean data to trigger code actions.

### Phase B: The Memory (RAG & Vectors)
*   **Task:** Allow the AI to answer questions about *your* codebase (which it wasn't trained on).
*   **The Mechanism:**
    *   **Chunking:** Split your code files into small pieces.
    *   **Embedding:** Turn those pieces into vector arrays (list of numbers).
    *   **Retrieval:** When asked a question, find the "nearest neighbor" vector (Cosine Similarity).
    *   **Generation:** Feed the relevant chunks to the LLM context.

### Phase C: The Hands (Tool Use & Agents)
*   **Task:** Give the AI the power to run commands.
*   **The Loop:** Use an agentic framework (like **Inngest** or **LangChain** - but preferably Inngest for durability).
*   **The Flow:**
    1.  AI decides: "I need to read `utils.ts`."
    2.  Agent executes: `fs.readFile('utils.ts')`.
    3.  Agent feeds content back to AI.
    4.  AI decides: "I found a bug. Detailed comment generated."

## 3. The Stack (Tiered Resources)

> **Note:** Search for the specific Titles/Authors listed below to find the content.

### 🟢 Tier 1: Intuition (Mental Models)
*   **Video:** "Intro to Large Language Models" by **Andrej Karpathy**.
    *   *Why:* The masterclass. Steps 0 to 1 on how GPT actually works (Next Token Prediction).
*   **Article:** "What Is Retrieval-Augmented Generation (RAG)?" by **NVIDIA** (or generic tech blogs).
    *   *Why:* Understand the "Open Book Exam" analogy.
*   **Video:** "AI Agents - What they are and how to build them" by **Matt Wolfe** (or generic overview).
    *   *Why:* High level view of the "Thought-Action-Observation" loop.

### 🟡 Tier 2: Implementation (How-To)
*   **Docs:** "OpenAI API Reference" (Chat Completions).
    *   *Why:* Learn the difference between `system`, `user`, and `assistant` messages.
*   **Guide:** "Vercel AI SDK Core Concepts".
    *   *Why:* The standard for streaming responses in Next.js.
*   **Tutorial:** "Building a RAG pipeline with Pinecone and LangChain" (Search for recent tutorials).
    *   *Why:* Practical implementation of vector search.

### 🔴 Tier 3: Research (The Source of Truth)
*   **Paper:** [Attention Is All You Need](https://arxiv.org/abs/1706.03762) (Vaswani et al.)
    *   *Focus:* The Abstract and Figure 1. This paper invented the Transformer architecture that runs the world today.
*   **Paper:** [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401)
    *   *Focus:* The original RAG paper.
*   **Article/Paper:** [ReAct: Synergizing Reasoning and Acting in Language Models](https://react-lm.github.io/)
    *   *Focus:* The logic behind "Agents". Reason -> Act -> Observe.

## 4. Socratic Questions (Prove You Know It)
*   Why does an LLM respond differently to the exact same prompt (if `temperature > 0`)?
*   What is the limitation of the "Context Window"? How does RAG solve this?
*   Explain "Vector Embeddings" to a 10-year-old. (Hint: It's coordinates on a map of meaning).
*   Why are "System Prompts" more powerful than "User Prompts" for defining behavior?
*   What is the danger of allowing an Agent to execute `exec()` commands? (Hint: Prompt Injection).
