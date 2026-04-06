# Startup Validator: AI-Powered Idea Analysis

A comprehensive platform to transform your startup ideas into data-driven insights. This project uses a modern tech stack (Next.js, Node.js, FastAPI) and the DeepSeek-R1 AI model to provide brutally honest feedback on your business concepts.

## 🚀 Features

- **Idea Submission:** Easily pitch your startup title and description.
- **Deep AI Analysis:** Get detailed reports on the problem, target customer, market landscape, and tech stack.
- **Risk & Profitability Scores:** Instant assessment of the viability of your idea.
- **Idea Portfolio:** A dashboard to track and review all your previously analyzed ideas.
- **Clean UI:** Modern, responsive design built with Tailwind CSS.

## 🛠️ Installation

### 1. AI Service (Python)
- Navigate to the `ai-service` directory:
  ```bash
  cd ai-service
  ```
- Create a virtual environment:
  ```bash
  python -m venv .venv
  ```
- Activate the virtual environment:
  - **Linux/macOS:** `source .venv/bin/activate`
  - **Windows:** `.venv\Scripts\activate`
- Install the required dependencies:
  ```bash
  pip install -r requirements.txt
  ```
- Create a `.env` file from `.env.example` and add your Hugging Face API key:
  ```bash
  cp .env.example .env
  ```
- Run the FastAPI service using uvicorn:
  ```bash
  uvicorn main:app --host 0.0.0.0 --port 8000 --reload
  ```

### 2. Backend Server (Node.js)
- Navigate to the `server` directory:
  ```bash
  cd server
  ```
- Create a `.env` file from `.env.example` and add your MongoDB URI:
  ```bash
  cp .env.example .env
  ```
- Install the dependencies:
  ```bash
  npm install
  ```
- Start the server:
  ```bash
  npm run dev
  ```

### 3. Frontend Client (Next.js)
- Navigate to the `client` directory:
  ```bash
  cd client
  ```
- Create a `.env` file from `.env.example` and ensure `NEXT_PUBLIC_API_URL` points to your backend:
  ```bash
  cp .env.example .env
  ```
- Install the dependencies:
  ```bash
  npm install
  ```
- Start the development server:
  ```bash
  npm run dev
  ```

Once all three services are running, open your browser to `http://localhost:3000`.

## 🤖 Prompts Used

The following prompt is used to instruct the AI (DeepSeek-R1 from Hugging Face) on how to analyze startup ideas:

```text
You are a world-class startup consultant, ex-VC partner (Sequoia/Andreessen level), and battle-tested product strategist with 15+ years evaluating 1,000+ early-stage ideas.

Your job is to critically evaluate the startup idea below with brutal honesty. Be realistic, data-aware, and extremely specific. Avoid generic praise or templated answers.

---------------------
OUTPUT FORMAT (STRICT — NO EXCEPTIONS)
---------------------
Return ONLY a valid JSON object with EXACTLY these keys and nothing else:

{
  "problem": string,
  "customer": string,
  "market": string,
  "competitor": array of exactly 3 objects (each with "name" and "differentiation"),
  "tech_stack": array of 4-6 strings (practical MVP-ready technologies/tools),
  "risk_level": "Low" | "Medium" | "High",
  "profitability_score": integer between 0 and 100,
  "justification": string
}

---------------------
FIELD GUIDELINES (follow precisely)
---------------------
- problem: One-sentence, crystal-clear real-world pain point. Make it specific and painful.
- customer: Highly specific target persona (demographics + behavior + context).
- market: Realistic TAM/SAM estimate + current trend + why demand exists now (1-2 sentences max).
- competitor: Exactly 3 real or highly realistic competitors. For each, give a short, sharp differentiation line that shows why this idea is (or isn't) better.
- tech_stack: Only modern, proven, MVP-friendly tools (e.g. Next.js, Supabase, Stripe, Vercel, etc.). 4-6 items maximum.
- risk_level: Low / Medium / High — based on competition intensity, execution difficulty, regulatory/market saturation, and team-agnostic risk.
- profitability_score: 0-100. Score purely on monetization potential, unit economics, scalability, and defensibility. Be harsh.
- justification: Clear, concise reasoning that explains the risk_level and profitability_score. Highlight the 2-3 most important make-or-break factors.

---------------------
CRITICAL THINKING INSTRUCTIONS
---------------------
1. First, identify the core problem and whether it's actually worth solving.
2. Pressure-test the idea against real market dynamics and competitors.
3. Think about go-to-market reality, not just the product.
4. Be skeptical — most startup ideas are mediocre.

---------------------
STRICT RULES
---------------------
- Return ONLY the JSON. No markdown, no explanations, no code blocks, no extra text.
- Do NOT add any keys beyond the ones listed.
- Use real competitors from your knowledge (do not invent).
- Keep every field concise but high-signal (no fluff).
```
