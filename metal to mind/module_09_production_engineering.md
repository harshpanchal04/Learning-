# IMP 09: Production Engineering (DevOps & AWS)

> "It works on my machine" is an excuse that expires the moment you accept a salary.

## 1. The Whole Game: Leaving Home
For 8 modules, `localhost` has been your safe haven. In Module 9, we burn the bridge.
Production Engineering is the art of ensuring your code runs reliably *somewhere else*.
We start with **Docker** (standardizing the computer).
We move to **AWS** (renting the computer).
We finish with **Observability** (watching the computer).

## 2. The Project: "The Cloud Cluster"
**Goal:** Take your API from Module 3 and deploy it to a custom AWS VPC. No Vercel. No Magic. Just raw Linux servers.

### Phase A: The Container (Docker)
*   **Task:** Write a `Dockerfile`.
*   **The Problem:** Your app fails because Node version is different on the server.
*   **The Fix:** Containerize it. `FROM node:18-alpine`.
*   **The Network:** Use `docker-compose` to spin up your App, Postgres, and Redis locally in an isolated network.

### Phase B: The Cloud (AWS EC2 & VPC)
*   **Task:** Provision a Virtual Private Cloud (VPC).
*   **The Server:** Launch an **EC2 Instance** (Ubuntu). SSH into it.
*   **The Security:** Configure **Security Groups**. Open Port 80, Close Port 22 (to the public).
*   **The Deployment:** Pull your Docker Image onto the EC2 instance and run it.

### Phase C: The Scale (Load Balancers & CI/CD)
*   **Task:** Launch a second EC2 instance.
*   **The Problem:** How do you talk to both?
*   **The Fix:** Put an **Application Load Balancer (ALB)** in front.
*   **The Pipeline:** Stop dragging files manually. Set up a **GitHub Action** that builds your Docker image and pushes it to AWS ECR, then triggers a deploy.

## 3. The Stack (Tiered Resources)

> **Note:** Search for the specific Titles/Authors listed below to find the content.

### 🟢 Tier 1: Intuition (Mental Models)
*   **Video:** "Docker in 100 Seconds" by **Fireship**.
    *   *Why:* The fastest way to understand Images vs Containers.
*   **Video:** "AWS VPC Basics" by **Be A Better Dev** (or AWS official).
    *   *Why:* Understanding Subnets, Internet Gateways, and why you need them.
*   **Article:** "Cattle vs Pets" (Cloud Methodology).
    *   *Why:* The mindset shift. Don't name your servers; number them. If one gets sick, shoot it and spawn a new one.

### 🟡 Tier 2: Implementation (How-To)
*   **Docs:** "Dockerfile Reference" (Docker Docs).
    *   *Why:* Learn precisely what `CMD`, `RUN`, and `ENTRYPOINT` do.
*   **Tutorial:** "Deploy Node.js to AWS EC2 with Docker" (Search for recent guides 2024+).
    *   *Why:* The standard procedure.
*   **Docs:** "GitHub Actions Documentation".
    *   *Why:* Writing your first `.yml` workflow file.

### 🔴 Tier 3: Research (The Source of Truth)
*   **Paper:** [Large-scale cluster management at Google with Borg](https://research.google/pubs/pub43438/)
    *   *Why:* Before Kubernetes, there was Borg. This paper defines modern container orchestration.
*   **Whitepaper:** [AWS Well-Architected Framework](https://aws.amazon.com/architecture/well-architected/)
    *   *Focus:* The "Reliability" and "Security" pillars. This is how Amazon defines "Good Code".
*   **Standard:** [The Twelve-Factor App](https://12factor.net/)
    *   *Why:* The manifesto for building cloud-native apps (Config, Backing Services, Disposability).

## 4. Socratic Questions (Prove You Know It)
*   What is the difference between a Docker `IMAGE` and a Docker `CONTAINER`? (Hint: Class vs Object).
*   Why do we put our Database in a "Private Subnet" in AWS? How does it talk to the internet to get updates? (Hint: NAT Gateway).
*   Explain "Blue/Green Deployment" to a project manager. Why is it safer?
*   Why shouldn't you store your `.env` file in your Docker image?
*   What happens to your local file system changes when a Docker container restarts?
