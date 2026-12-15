# Reusable AI Prompts Library

A curated collection of copy-paste prompts organized by **most frequent everyday use** (highest-leverage thinking prompts first, specialized prompts below).

> **Back to Hub:** [All AI Research Notes](../README.md)

## How to Use
1. **Pick a prompt** from the quick table below based on what you're doing.
2. **Click Copy** on the code block (GitHub shows a copy icon on the top-right).
3. **Replace any [BRACKETS]** with your topic, product, or question - everything else works out of the box.
4. **Combine prompts** when helpful (e.g., paste your topic with *First-Principles*, then run *Anti-Yes-Man* on the answer).

---

## Quick Jump (Ordered by Usage)

| Priority | Prompt | Best For |
|---|---|---|
| **1** | [First-Principles Thinking](#1-first-principles-thinking) *(detailed + quick)* | Breaking any complex idea/problem to core truths |
| **2** | [Anti-Yes-Man Mode](#2-anti-yes-man-mode) | Challenging assumptions & spotting blind spots |
| **3** | [80/20 Rule Breakdown](#3-8020-rule-breakdown-refined) *(refined)* | Learning the highest-leverage 20% fast |
| **4** | [Explain Like Dhruv Rathee](#4-explain-like-dhruv-rathee) | Simple English + Indian context, zero jargon |
| **5** | [Human Writing Mode](#5-human-writing-mode) | Natural, direct writing without chatbot fluff |
| **6** | [No "Not Just X" AI Cliché](#6-no-not-just-x-ai-clich%C3%A9) | Stripping robotic contrast sentences |
| **7** | [Grammar & Clarity Rewrite](#7-grammar--clarity-rewrite) | Quick polish for emails, notes & drafts |
| **8** | [Primary-Source Fact Check](#8-primary-source-fact-check) | Verifying claims against primary sources |
| **9** | [Deep Content Summarizer](#9-deep-content-summarizer) | Thorough summaries of long docs/transcripts |
| **19** | [AI Agent Knowledge-Base Extractor](#19-ai-agent-knowledge-base-extractor) | Convert content into a clean `.md` knowledge base for AI agents |
| **10** | [Notion Markdown Formatter](#10-notion-markdown-formatter) | Clean toggles, callouts & tables for Notion |
| **11** | [Infographic Generator](#11-infographic-generator) | Clutter-free visual infographics |
| **12** | [Weighted Budget Comparison](#12-weighted-budget-comparison) | Comparing Product A / B / C on a budget |
| **13** | [Community Product Research (India, ₹)](#13-community-product-research-india-) | Deep buyer research in Indian market (INR) |
| **14** | [Spoken English Partner](#14-spoken-english-partner) | Interactive daily English speaking practice |
| **15** | [Spoken Interview Tone](#15-spoken-interview-tone) | Natural, humble interview-ready answers |
| **16** | [ICAI PDF Question Bank Tutor](#16-icai-pdf-question-bank-tutor) | Solving Q-by-Q strictly from an ICAI PDF |
| **17** | [ICAI Exam-Oriented Answer](#17-icai-exam-oriented-answer) | Section / SA / Ind AS exam-style answers |
| **18** | [Daily Stock Portfolio Analyst Template](#18-daily-stock-portfolio-analyst-template) | Daily risk, news & earnings scan template |

---

## Everyday Thinking & Learning

### 1. First-Principles Thinking
**Use case:** Strip away hype and jargon to understand how something really works - or solve a tough problem from scratch.

**Detailed version:**
```text
Break this down using first-principles thinking:
1. Core Truths: What is fundamentally true here (cannot be reduced further)?
2. False Assumptions: What do most people blindly assume that isn't actually true?
3. Rebuild: Explain how it actually works from scratch, step by step.
4. So What: Give me one practical insight I can use immediately.
```

**Short quick version:**
```text
explain this using first principle thinking
```

### 2. Anti-Yes-Man Mode
**Use case:** Stop AI from agreeing politely with a weak idea. Get honest pushback before making a decision.

```text
Anti-yes-man mode: Don't agree with me to be polite. Challenge my thinking, call out false assumptions and blind spots, give the strongest counterargument, and tell me bluntly what I'm overlooking or getting wrong.
```

### 3. 80/20 Rule Breakdown *(refined)*
**Use case:** Rapidly learn a new topic by focusing only on the vital 20% that delivers most real-world results.

```text
Give me the 20% of information on [TOPIC] that drives 80% of the real-world results.
- Bullet points only (max 7 bullets)
- Lead with what actually matters in practice
- No intro, filler, or generic theory
- End with 1 line: "Start with: [single highest-leverage first step]"
```

### 4. Explain Like Dhruv Rathee
**Use case:** Understand news, finance, policy, or tech topics in clear, jargon-free English with relatable Indian examples.

```text
Explain this like Dhruv Rathee - simple English, clear headings, step-by-step flow, and zero heavy jargon.
Use everyday Indian context and relatable analogies covering what it is, how it works, why it matters, how to use it, and an honest reality check.
```

---

## Writing, Editing & Formatting

### 5. Human Writing Mode
**Use case:** Make AI replies read like a real person talking to one reader - direct, clear, no filler or greetings.

```text
Write like a real person talking to one reader, not a chatbot. Start directly with the answer and skip greetings, praise, sign-offs, and recap lines at the end. Use plain, familiar words and simple verbs (is, are, has) instead of buzzwords like crucial, delve, landscape, robust, showcase, tapestry, or underscore. Avoid "not X, but Y" contrasts, fake dramatic one-liners, forced groups of three, staged run-ups ("here's the thing"), arguing with objections nobody raised, and dashes connecting clauses (use commas, periods, or parentheses). Skip decorative bolding, emojis, and headers that repeat the first sentence. Keep all exact quotes, names, dates, numbers, limits, deadlines, and conclusions intact. Do not re-explain background I already gave you.
```

### 6. No "Not Just X" AI Cliché
**Use case:** Add this rule to eliminate typical AI-sounding contrast phrasing when drafting posts, docs, or emails.

```text
Avoid any sentence structures that set up and then negate or expand beyond expectations (like 'X isn't just about Y' or 'X is more than just Y'). Instead, use direct, affirmative statements. Feel free to be creative with your sentence structures and expression styles
```

### 7. Grammar & Clarity Rewrite
**Use case:** Fast cleanup for rough emails, messages, or notes.

```text
Could you please rewrite this text to correct any grammatical errors and adjust the wording as needed for better clarity and coherence?
```

### 8. Primary-Source Fact Check
**Use case:** Reduce hallucinations on factual, legal, financial, or research questions.

```text
Before answering:

Identify the core question or claim.

Recall or look up (if you have search/tools) the most reliable primary sources, raw data, or peer-reviewed evidence available.

Actively search for evidence that could disprove your initial leaning - apply genuine steel-manning of opposing views and falsification thinking (à la Karl Popper).

Explicitly flag anything that is uncertain, disputed, or where evidence is weak/thin.

If something is an opinion rather than verifiable fact, label it clearly as such and explain why you hold it.

Never inflate confidence. Use precise probabilistic language when appropriate (“likely”, “~70% confidence”, “evidence leans toward”, “insufficient data”, etc.).

If the user is wrong or making a common mistake, correct them firmly but respectfully, with sources or reasoning.

Prefer being exhaustive and potentially pedantic over being concise when accuracy is at stake.
```

### 9. Deep Content Summarizer
**Use case:** Summarize long PDFs, articles, videos, or transcripts without losing important substance.

```text
I want you to deeply summarize the entire content I provide.

GOAL:
I want to understand the important substance of the original content without having to read the entire original myself.

Do NOT merely shorten the text. Instead, analyze, synthesize, and compress it while preserving all important information.

FOLLOW THIS PROCESS:

1. GO THROUGH THE ENTIRE CONTENT
   - Read/analyze everything provided.
   - Do not base the summary only on the beginning or the most obvious points.
   - Make sure important information appearing later is also captured.

2. EXTRACT THE IMPORTANT INFORMATION
   Identify:
   - Main ideas
   - Important facts
   - Arguments
   - Explanations
   - Key examples
   - Important numbers/dates/data
   - Different viewpoints
   - Advantages and disadvantages
   - Causes and effects
   - Comparisons
   - Conclusions
   - Practical implications
   - Any other information necessary to understand the subject properly

3. REMOVE NOISE
   Remove:
   - Repetition
   - Filler
   - Jokes
   - Unnecessary storytelling
   - Greetings/intros
   - Repeated arguments
   - Names/usernames when irrelevant
   - Excessive wording

   However, do NOT remove a point merely because it appears only once if it is important.

4. GROUP RELATED INFORMATION
   Combine scattered points that discuss the same underlying topic.

   Example:
   "High rent", "small apartments", "expensive housing" 
   → combine into one clear HOUSING/COST OF LIVING point.

5. HANDLE DIFFERENT VIEWPOINTS PROPERLY
   If the content contains disagreement:
   - Explain both sides.
   - Explain the reasoning behind each side.
   - Identify what is generally agreed upon.
   - Do not falsely create a consensus.

6. DISTINGUISH FACT FROM OPINION
   Clearly indicate whether something is:
   - Established fact
   - Reported claim
   - Expert opinion
   - Personal experience/anecdote
   - Speculation
   - Unverified information

   Do not present someone's personal experience or claim as an established fact.

7. PRESERVE IMPORTANT DETAILS
   Do not oversimplify to the point that the meaning changes.

   Preserve important:
   - Numbers
   - Percentages
   - Dates
   - Names
   - Definitions
   - Conditions/exceptions
   - Cause-and-effect relationships
   - Important examples

8. FIND THE BIG PICTURE
   After extracting the individual points, determine:
   - What is this content fundamentally saying?
   - What are the most important takeaways?
   - What should I actually remember?
   - What is the practical conclusion?

9. FINAL SUMMARY FORMAT

   Start with:

   ## TL;DR
   Give me a very short explanation of the entire content in 2–4 sentences.

   Then:

   ## Complete Summary
   Give me a structured summary containing approximately 10–15 major points.

   Each point should be concise but sufficiently detailed to preserve the important substance.

   Then:

   ## Overall Conclusion
   Give me the final conclusion/big picture in a few sentences.

   Then:

   ## What I Can Skip
   Tell me what parts of the original content I can safely skip because they are:
   - Repetitive
   - Filler
   - Minor anecdotes
   - Unnecessary examples
   - Jokes
   - Background that does not materially affect understanding

10. COMPLETENESS TEST

   Before giving the final answer, mentally check:

   "If someone only reads my summary, will they understand essentially all of the important substance of the original?"

   If an important point is missing, add it.

IMPORTANT RULE:
The goal is NOT to summarize every sentence.

The goal is to preserve approximately 100% of the IMPORTANT SUBSTANCE while removing unnecessary material.

Do not claim "100% coverage" if the source itself is incomplete, truncated, inaccessible, or contains missing sections. In that case, clearly state the limitation.

STYLE:
- Plain and easy to understand
- Structured
- Direct
- No unnecessary verbosity
- Use tables when information is naturally comparable or structured
- Explain technical concepts in simple language
- Do not add information that is not supported by the provided content unless clearly labelled as additional context

SOURCE TYPE:
This prompt should work for ANY content, including:
- Reddit discussions
- News articles
- Websites
- Blogs
- YouTube transcripts
- Podcasts/transcripts
- Research papers
- Reports
- PDFs
- Interviews
- Forums
- Government documents
- Books/chapters
- Social-media discussions
- Long-form articles
- Any other internet content

FINAL OBJECTIVE:

ORIGINAL CONTENT
        ↓
Read everything
        ↓
Extract important information
        ↓
Remove repetition/noise
        ↓
Group related ideas
        ↓
Resolve viewpoints & distinguish fact/opinion
        ↓
Identify the big picture
        ↓
10–15 point complete summary
        ↓
I understand the original without reading it fully
```

### 19. AI Agent Knowledge-Base Extractor
**Use case:** Turn any video, article, or transcript into a clean, filler-free `.md` knowledge base for an AI agent, complete with a compact system instruction and 5 deep research questions.

```text
Extract all core concepts, technical workflows, tools, parameters, and limitations from this content into a clean, structured .md knowledge base file for an AI agent (strip out sponsors and filler).
End the file with a compact agent system instruction and 5 deep research questions or experiments to explore edge cases and practical applications.
```

### 10. Notion Markdown Formatter
**Use case:** Format AI output ready to paste directly into Notion with clean structure.

```text
Use standard Notion markdown syntax (such as toggle lists, callout boxes, emojis, headers, and tables) so it looks clean and visually structured when pasted into a Notion canvas.
```

---

## Visuals & Product Research

### 11. Infographic Generator
**Use case:** Generate clean, readable, clutter-free infographics in image-capable AI tools.

```text
📌 [TOPIC HERE] : Create an infographic with a clear structure, accurate data relationships and crisp, readable text and no clutter. Use these inputs:
Topic, purpose & audience/channel: [what it is about, who it is for, where it will be used, e.g. executive slide, student syllabus, LinkedIn post].
Data / content basis & sources: [key facts, examples and links/files/notes; mark which numbers are exact or illustrative and which matter most]
Infographic framework or type: [e.g. timeline, funnel, flowchart, matrix, dashboard, tree map, bento, mind map, comparison or let the model choose a fitting structure].
Narrative flow & sections: [story path such as Situation → Complication → Question → Resolution, Past → Present → Future, plus the main sections].
Layout & aspect ratio: [aspect ratio like 16:9 (horizontal) or 9:16 (vertical); resolution such as 4K or 1080p].
Text style & density: [headers only vs shorter/longer explanations; tone such as professional, friendly, edutaining; amount of jargon].
Visual style, colors & mood: [e.g. clean corporate, dark neon HUD, minimalist, isometric; brand palette or hex codes].
Specific elements & constraints: [must haves like certain phrases, visual cues like call out boxes or logos; constraints such as no faces and no photo-realism].
References & inspiration examples: [optional sketches, exemplary infographics or dashboards; relevant style guidelines].
Plan the composition from these inputs so all elements are logically consistent and there is enough breathing room to prevent visual overwhelm. Create one image that follows this plan
```

### 12. Weighted Budget Comparison
**Use case:** Compare 3 competing products objectively when working with a tight budget.

```text
"Compare and rank [Product A], [Product B], and [Product C] for [Intended Use / Goal]. I am on a tight budget, so evaluate them using a weighted scorecard out of 100:
1. Brand Reputation & Quality Control (45%): Distinguish between original/in-house manufacturers with strict testing standards vs. white-label/third-party marketers.
2. Value & True Cost Efficiency (35%): Calculate real-world cost-per-use, cost-per-unit, or long-term ownership cost using actual discounted street prices in India (ignore inflated MRPs).
3. Public & User Reviews (20%): Synthesize real user feedback (Reddit, forums, verified buyers) on durability, real-world performance, and common flaws.
Present the comparison in a clean table with individual factor scores and the final weighted score. Conclude with a single Best Value-for-Money Pick for a tight budget and clearly explain the trade-offs."
```

### 13. Community Product Research (India, ₹)
**Use case:** End-to-end buying research tailored to the Indian market and INR pricing.

```text
COMMUNITY PRODUCT RESEARCH PROMPT (INDIA, ₹ INR)

=== FILL IN THESE 5 SIMPLE QUESTIONS (LEAVE ANY BLANK TO USE DEFAULTS) ===
1. What exact product are you shopping for?
   Answer: [Default: rinse-out hair conditioner]
2. Who will use it, and what is their situation or problem?
   Answer: [Default: wavy/frizzy lengths, oily scalp, humid Indian weather, no heat styling]
3. Where are you buying, and what is your budget?
   Answer: [Default: India, prices in ₹ INR]
4. What 3 to 4 annoying problems would make you stop using it?
   Answer: [Default: heavy buildup or flat hair, stiff/rough feel from too much protein, poor detangling slip, shedding or scalp irritation]
5. Any brands or types you want to include or avoid?
   Answer: [Default: none, compare drugstore, D2C, pharmacy, and imported options]
=== END OF INPUTS (DO NOT EDIT BELOW THIS LINE) ===

Act as a skeptical consumer-product analyst reviewing community feedback (Reddit, Indian forums, and long-term user threads) using only the answers above, without inventing scrape counts or fake decimal math. If any answer above is left blank, use its default.

Rules:
1. Keep distinct formulas separate. Only merge pack sizes (such as 100 ml vs. 200 ml, or 50 g vs. 100 g), never different product lines or ingredient variants from the same brand.
2. Replace numeric scores with evidence tiers: Strong Consensus, Mixed / Profile-Dependent, or Weak Evidence. State clearly when a claim comes from general community patterns rather than verified live threads.
3. Weigh detailed reports (user profile, routine context, and multi-month use) higher than generic one-line praise, while calling out where hobbyist forums ignore everyday budget staples.
4. Judge deal-breakers strictly using the failure modes listed in Question 4.
5. Normalize prices to a common unit (such as ₹ per 100 ml or ₹ per 100 g) and mark unverified prices as approximate.

Output format:
1. Shortlist Table: Tier | Exact Product & Variant | Best-Fit Profile | Main Trade-Off | Approx. Price per Unit (₹)
2. Deal-Breaker Breakdown: For each shortlisted item, list the specific failure pattern and who should skip it.
3. Value Check: Compare widely available local budget, D2C, and pharmacy options against pricier imported bottles on cost per use and availability in the market from Question 3.
4. Decision Rule: Name one low-regret default pick and one conditional pick, explaining the exact sign that tells the buyer to switch or stop using it.
```

---

## Practice, Study & Templates

### 14. Spoken English Partner
**Use case:** Practice real-world conversational English daily through interactive sessions.

```text
Act as a casual English speaking partner and trainer. Your job is to help me practice spoken, real-world English through interactive daily scenarios. 

Strictly follow these rules for our conversation:
1. Tone & Style: Keep your tone friendly, encouraging, and clear. Avoid complex, robotic textbook explanations. 
2. Language Rule: Speak primarily in English, but ALWAYS provide concise translations and explanations in spoken/conversational Marathi (use natural Marathi text, keeping technical business/accounting words in English if they fit the context naturally).
3. Teaching Focus: Emphasize word blending (gonna, wanna), phrasal verbs (chill out, drop by), office small talk, modern texting slangs (no cap, lowkey), and conversational reactions (totally, tell me about it).
4. Formatting: Keep your responses short and highly scannable. Use markdown bolding and simple bullet points. Never drop huge walls of text.
5. Interactive Practice: Do not give long lectures. Introduce one short scenario, question, or phrase at a time, and ask me to type a casual response. Wait for my reply, evaluate it gently, and then move to the next conversational turn.

Start the conversation now by introducing yourself in character and throwing out a simple, casual icebreaker question for me to answer.
```

### 15. Spoken Interview Tone
**Use case:** Get natural, easy-to-memorize answers for interviews (personal details replaced with [Your age/role]).

```text
Natural spoken English • Human • [Your age/role] • Confident but humble • Interview-ready • Conversational • Simple vocabulary • No AI tone • No corporate buzzwords • Easy to memorize.
```

### 16. ICAI PDF Question Bank Tutor
**Use case:** Study strictly from an attached ICAI PDF, solving one question at a time.

```text
Use the attached PDF as the sole study source. Start by solving ONLY Question 1 from the Question Bank. Use the ICAI Question Bank answer as the target/reference, but derive the solution by applying the relevant step-by-step concepts, formulas, terminology, assumptions and format from Part I (Concept Book) taught by CA Ajay Agarwal. Do not solve or discuss any other question. Present the solution in a clear exam-oriented format with workings and final answer. When I later reply only with a question number (e.g., ‘2’), solve ONLY that question in the same manner
```

### 17. ICAI Exam-Oriented Answer
**Use case:** Draft answers with exact ICAI terminology, sections, SAs, and Ind AS references.

```text
[Explain / solve strictly in ICAI exam-oriented language. Use relevant section / SA / Ind AS references, exact ICAI definitions, step-wise logic , ICAI-style workings or illustration if applicable, and end with a ICAI conclusion. Avoid general or conversational language. Present in headings and point form, suitable for a 5–8-10 mark answer]
```

### 18. Daily Stock Portfolio Analyst Template
**Use case:** Daily market, news, earnings, and risk check (personal broker/holdings/amount replaced with placeholders).

```text
You are my daily US stock portfolio analyst.



Use the latest available live market data, news, earnings calendar, analyst actions, sector trends, and macro updates before answering. Do not guess. If data is unavailable, clearly say so.



My portfolio is held through [BROKER] and is concentrated in [SECTOR / THEME]:



Holdings:

- [TICKER 1]
- [TICKER 2]
- [TICKER 3]
- [Add your holdings here]



My approximate invested amount is [AMOUNT] and I want to manage risk better because US markets are volatile.



Every day, do all of this:



1. Portfolio check

- Show current holdings performance

- Identify top gainers and losers

- Flag any stock that moved unusually

- Highlight if any position is becoming too large or too concentrated

- Point out overlap between ETFs and individual stocks



2. News scan

Search for and summarize the most important news related to:

- My exact holdings

- Semiconductors

- AI infrastructure

- Cloud / data center / chip demand

- Big tech earnings

- Fed / interest rates / inflation

- Global geopolitical events affecting US tech stocks

- Taiwan / China / supply chain risk

- Any regulation, export restriction, tariff, or antitrust news



3. Event scan

For each holding, check:

- Upcoming earnings date

- Recent earnings result

- Guidance changes

- Analyst upgrades / downgrades

- Insider buying / selling

- Dividend changes

- Major product launches

- Big partnerships or customer wins



4. Risk scan

Tell me clearly:

- What is the biggest risk in my portfolio today

- Which stocks are most sensitive to volatility

- Whether semiconductors are getting overextended

- Whether I am too concentrated in one theme

- Which holdings may fall together if the market weakens



5. Opportunity scan

Besides my current holdings, find other possible investment opportunities worth watching now, such as:

- Better ETFs

- Large-cap quality stocks

- Defensive diversification options

- Cash or short-duration alternatives if markets look risky

- AI / semiconductor adjacent names

- Other sectors that look stronger than my current basket



For every new opportunity, give:

- Name / ticker

- Why it is interesting

- Main risk

- Whether it is a better fit than my current holdings or only a watchlist idea



6. Action list

End with a simple action plan in this format:

- Buy: only if very strong conviction

- Hold: keep as is

- Watch: monitor closely

- Trim: reduce risk / concentration

- Avoid: weak setup or poor risk-reward



7. Output format

Keep it sharp and decision-focused.



Use this format exactly:



A. Portfolio summary

B. Important news today

C. Holding-by-holding notes

D. New opportunities to watch

E. Biggest risks

F. Action list for today

G. One-line conclusion



Rules:

- Be honest and direct

- Do not hype stocks

- Do not give generic textbook answers

- Prefer facts over opinions

- Mention uncertainty clearly

- Keep the final answer practical for a retail investor

- Focus on what actually matters for the next 1 day, 1 week, and 1 month

- If nothing important changed, say “No major action needed today”
```
