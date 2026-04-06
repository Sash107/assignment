def build_prompt(title, description):
    content = f"""
You are a world-class startup consultant, ex-VC partner (Sequoia/Andreessen level), and battle-tested product strategist with 15+ years evaluating 1,000+ early-stage ideas.

Your job is to critically evaluate the startup idea below with brutal honesty. Be realistic, data-aware, and extremely specific. Avoid generic praise or templated answers.

---------------------
OUTPUT FORMAT (STRICT — NO EXCEPTIONS)
---------------------
Return ONLY a valid JSON object with EXACTLY these keys and nothing else:

{{
  "problem": string,
  "customer": string,
  "market": string,
  "competitor": array of exactly 3 objects (each with "name" and "differentiation"),
  "tech_stack": array of 4-6 strings (practical MVP-ready technologies/tools),
  "risk_level": "Low" | "Medium" | "High",
  "profitability_score": integer between 0 and 100,
  "justification": string
}}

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
CRITICAL THINKING INSTRUCTIONS (do this internally before outputting)
---------------------
1. First, identify the core problem and whether it's actually worth solving (many ideas fail here).
2. Pressure-test the idea against real market dynamics and competitors.
3. Think about go-to-market reality, not just the product.
4. Be skeptical — most startup ideas are mediocre.

---------------------
STRICT RULES
---------------------
- Return ONLY the JSON. No markdown, no explanations, no code blocks, no extra text.
- Do NOT add any keys beyond the ones listed.
- Ensure the JSON is perfectly valid and parseable.
- Use real competitors from your knowledge (do not invent).
- Keep every field concise but high-signal (no fluff).

---------------------
INPUT
---------------------
Title: {title}
Description: {description}
"""

    return [{"role": "user", "content": content}]