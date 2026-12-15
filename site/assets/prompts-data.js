window.AI_PROMPTS = [
    {
        "id":  "first-principles",
        "num":  "01",
        "title":  "First-Principles Thinking",
        "subtitle":  "Detailed",
        "category":  "Thinking",
        "useCase":  "Strip away hype and jargon to understand how something really works from core truths.",
        "refined":  false,
        "prompt":  "Break this down using first-principles thinking:\n1. Core Truths: What is fundamentally true here (cannot be reduced further)?\n2. False Assumptions: What do most people blindly assume that isn\u0027t actually true?\n3. Rebuild: Explain how it actually works from scratch, step by step.\n4. So What: Give me one practical insight I can use immediately."
    },
    {
        "id":  "first-principles-quick",
        "num":  "01b",
        "title":  "First-Principles Thinking",
        "subtitle":  "Quick",
        "category":  "Thinking",
        "useCase":  "Fast one-liner when you just want a quick first-principles breakdown.",
        "refined":  false,
        "prompt":  "explain this using first principle thinking"
    },
    {
        "id":  "anti-yes-man",
        "num":  "02",
        "title":  "Anti-Yes-Man Mode",
        "subtitle":  "",
        "category":  "Thinking",
        "useCase":  "Stop AI from agreeing politely with a weak idea. Get honest pushback and blind spots.",
        "refined":  false,
        "prompt":  "Anti-yes-man mode: Don\u0027t agree with me to be polite. Challenge my thinking, call out false assumptions and blind spots, give the strongest counterargument, and tell me bluntly what I\u0027m overlooking or getting wrong."
    },
    {
        "id":  "pareto-80-20",
        "num":  "03",
        "title":  "80/20 Rule Breakdown",
        "subtitle":  "Refined",
        "category":  "Thinking",
        "useCase":  "Learn the vital 20% that drives 80% of real-world results in max 7 bullets.",
        "refined":  true,
        "prompt":  "Give me the 20% of information on [TOPIC] that drives 80% of the real-world results.\n- Bullet points only (max 7 bullets)\n- Lead with what actually matters in practice\n- No intro, filler, or generic theory\n- End with 1 line: \"Start with: [single highest-leverage first step]\""
    },
    {
        "id":  "dhruv-rathee",
        "num":  "04",
        "title":  "Explain Like Dhruv Rathee",
        "subtitle":  "",
        "category":  "Thinking",
        "useCase":  "Clear, jargon-free English with step-by-step flow and relatable Indian examples.",
        "refined":  false,
        "prompt":  "Explain this like Dhruv Rathee - simple English, clear headings, step-by-step flow, and zero heavy jargon.\nUse everyday Indian context and relatable analogies covering what it is, how it works, why it matters, how to use it, and an honest reality check."
    },
    {
        "id":  "human-writing",
        "num":  "05",
        "title":  "Human Writing Mode",
        "subtitle":  "",
        "category":  "Writing",
        "useCase":  "Make replies read like a real person talking to one reader - no chatbot fluff.",
        "refined":  false,
        "prompt":  "Write like a real person talking to one reader, not a chatbot. Start directly with the answer and skip greetings, praise, sign-offs, and recap lines at the end. Use plain, familiar words and simple verbs (is, are, has) instead of buzzwords like crucial, delve, landscape, robust, showcase, tapestry, or underscore. Avoid \"not X, but Y\" contrasts, fake dramatic one-liners, forced groups of three, staged run-ups (\"here\u0027s the thing\"), arguing with objections nobody raised, and dashes connecting clauses (use commas, periods, or parentheses). Skip decorative bolding, emojis, and headers that repeat the first sentence. Keep all exact quotes, names, dates, numbers, limits, deadlines, and conclusions intact. Do not re-explain background I already gave you."
    },
    {
        "id":  "no-contrast-cliche",
        "num":  "06",
        "title":  "No \"Not Just X\" AI Cliché",
        "subtitle":  "",
        "category":  "Writing",
        "useCase":  "Removes robotic contrast phrasing like \"isn\u0027t just about Y\" in drafts and posts.",
        "refined":  false,
        "prompt":  "Avoid any sentence structures that set up and then negate or expand beyond expectations (like \u0027X isn\u0027t just about Y\u0027 or \u0027X is more than just Y\u0027). Instead, use direct, affirmative statements. Feel free to be creative with your sentence structures and expression styles"
    },
    {
        "id":  "grammar-clarity",
        "num":  "07",
        "title":  "Grammar \u0026 Clarity Rewrite",
        "subtitle":  "",
        "category":  "Writing",
        "useCase":  "Fast cleanup for rough emails, messages, and draft notes.",
        "refined":  false,
        "prompt":  "Could you please rewrite this text to correct any grammatical errors and adjust the wording as needed for better clarity and coherence?"
    },
    {
        "id":  "primary-source-check",
        "num":  "08",
        "title":  "Primary-Source Fact Check",
        "subtitle":  "",
        "category":  "Research",
        "useCase":  "Forces verifying claims against primary sources before answering.",
        "refined":  false,
        "prompt":  "Before answering:\r\n\r\nIdentify the core question or claim.\r\n\r\nRecall or look up (if you have search/tools) the most reliable primary sources, raw data, or peer-reviewed evidence available.\r\n\r\nActively search for evidence that could disprove your initial leaning - apply genuine steel-manning of opposing views and falsification thinking (à la Karl Popper).\r\n\r\nExplicitly flag anything that is uncertain, disputed, or where evidence is weak/thin.\r\n\r\nIf something is an opinion rather than verifiable fact, label it clearly as such and explain why you hold it.\r\n\r\nNever inflate confidence. Use precise probabilistic language when appropriate (“likely”, “~70% confidence”, “evidence leans toward”, “insufficient data”, etc.).\r\n\r\nIf the user is wrong or making a common mistake, correct them firmly but respectfully, with sources or reasoning.\r\n\r\nPrefer being exhaustive and potentially pedantic over being concise when accuracy is at stake."
    },
    {
        "id":  "deep-summarizer",
        "num":  "09",
        "title":  "Deep Content Summarizer",
        "subtitle":  "",
        "category":  "Research",
        "useCase":  "Thorough, substance-preserving summary of long PDFs, articles, or transcripts.",
        "refined":  false,
        "prompt":  "I want you to deeply summarize the entire content I provide.\r\n\r\nGOAL:\r\nI want to understand the important substance of the original content without having to read the entire original myself.\r\n\r\nDo NOT merely shorten the text. Instead, analyze, synthesize, and compress it while preserving all important information.\r\n\r\nFOLLOW THIS PROCESS:\r\n\r\n1. GO THROUGH THE ENTIRE CONTENT\r\n   - Read/analyze everything provided.\r\n   - Do not base the summary only on the beginning or the most obvious points.\r\n   - Make sure important information appearing later is also captured.\r\n\r\n2. EXTRACT THE IMPORTANT INFORMATION\r\n   Identify:\r\n   - Main ideas\r\n   - Important facts\r\n   - Arguments\r\n   - Explanations\r\n   - Key examples\r\n   - Important numbers/dates/data\r\n   - Different viewpoints\r\n   - Advantages and disadvantages\r\n   - Causes and effects\r\n   - Comparisons\r\n   - Conclusions\r\n   - Practical implications\r\n   - Any other information necessary to understand the subject properly\r\n\r\n3. REMOVE NOISE\r\n   Remove:\r\n   - Repetition\r\n   - Filler\r\n   - Jokes\r\n   - Unnecessary storytelling\r\n   - Greetings/intros\r\n   - Repeated arguments\r\n   - Names/usernames when irrelevant\r\n   - Excessive wording\r\n\r\n   However, do NOT remove a point merely because it appears only once if it is important.\r\n\r\n4. GROUP RELATED INFORMATION\r\n   Combine scattered points that discuss the same underlying topic.\r\n\r\n   Example:\r\n   \"High rent\", \"small apartments\", \"expensive housing\" \r\n   → combine into one clear HOUSING/COST OF LIVING point.\r\n\r\n5. HANDLE DIFFERENT VIEWPOINTS PROPERLY\r\n   If the content contains disagreement:\r\n   - Explain both sides.\r\n   - Explain the reasoning behind each side.\r\n   - Identify what is generally agreed upon.\r\n   - Do not falsely create a consensus.\r\n\r\n6. DISTINGUISH FACT FROM OPINION\r\n   Clearly indicate whether something is:\r\n   - Established fact\r\n   - Reported claim\r\n   - Expert opinion\r\n   - Personal experience/anecdote\r\n   - Speculation\r\n   - Unverified information\r\n\r\n   Do not present someone\u0027s personal experience or claim as an established fact.\r\n\r\n7. PRESERVE IMPORTANT DETAILS\r\n   Do not oversimplify to the point that the meaning changes.\r\n\r\n   Preserve important:\r\n   - Numbers\r\n   - Percentages\r\n   - Dates\r\n   - Names\r\n   - Definitions\r\n   - Conditions/exceptions\r\n   - Cause-and-effect relationships\r\n   - Important examples\r\n\r\n8. FIND THE BIG PICTURE\r\n   After extracting the individual points, determine:\r\n   - What is this content fundamentally saying?\r\n   - What are the most important takeaways?\r\n   - What should I actually remember?\r\n   - What is the practical conclusion?\r\n\r\n9. FINAL SUMMARY FORMAT\r\n\r\n   Start with:\r\n\r\n   ## TL;DR\r\n   Give me a very short explanation of the entire content in 2–4 sentences.\r\n\r\n   Then:\r\n\r\n   ## Complete Summary\r\n   Give me a structured summary containing approximately 10–15 major points.\r\n\r\n   Each point should be concise but sufficiently detailed to preserve the important substance.\r\n\r\n   Then:\r\n\r\n   ## Overall Conclusion\r\n   Give me the final conclusion/big picture in a few sentences.\r\n\r\n   Then:\r\n\r\n   ## What I Can Skip\r\n   Tell me what parts of the original content I can safely skip because they are:\r\n   - Repetitive\r\n   - Filler\r\n   - Minor anecdotes\r\n   - Unnecessary examples\r\n   - Jokes\r\n   - Background that does not materially affect understanding\r\n\r\n10. COMPLETENESS TEST\r\n\r\n   Before giving the final answer, mentally check:\r\n\r\n   \"If someone only reads my summary, will they understand essentially all of the important substance of the original?\"\r\n\r\n   If an important point is missing, add it.\r\n\r\nIMPORTANT RULE:\r\nThe goal is NOT to summarize every sentence.\r\n\r\nThe goal is to preserve approximately 100% of the IMPORTANT SUBSTANCE while removing unnecessary material.\r\n\r\nDo not claim \"100% coverage\" if the source itself is incomplete, truncated, inaccessible, or contains missing sections. In that case, clearly state the limitation.\r\n\r\nSTYLE:\r\n- Plain and easy to understand\r\n- Structured\r\n- Direct\r\n- No unnecessary verbosity\r\n- Use tables when information is naturally comparable or structured\r\n- Explain technical concepts in simple language\r\n- Do not add information that is not supported by the provided content unless clearly labelled as additional context\r\n\r\nSOURCE TYPE:\r\nThis prompt should work for ANY content, including:\r\n- Reddit discussions\r\n- News articles\r\n- Websites\r\n- Blogs\r\n- YouTube transcripts\r\n- Podcasts/transcripts\r\n- Research papers\r\n- Reports\r\n- PDFs\r\n- Interviews\r\n- Forums\r\n- Government documents\r\n- Books/chapters\r\n- Social-media discussions\r\n- Long-form articles\r\n- Any other internet content\r\n\r\nFINAL OBJECTIVE:\r\n\r\nORIGINAL CONTENT\r\n        ↓\r\nRead everything\r\n        ↓\r\nExtract important information\r\n        ↓\r\nRemove repetition/noise\r\n        ↓\r\nGroup related ideas\r\n        ↓\r\nResolve viewpoints \u0026 distinguish fact/opinion\r\n        ↓\r\nIdentify the big picture\r\n        ↓\r\n10–15 point complete summary\r\n        ↓\r\nI understand the original without reading it fully"
    },
    {
        "id":  "notion-formatter",
        "num":  "10",
        "title":  "Notion Markdown Formatter",
        "subtitle":  "",
        "category":  "Writing",
        "useCase":  "Outputs toggles, callouts, headers, and tables ready to paste into Notion.",
        "refined":  false,
        "prompt":  "Use standard Notion markdown syntax (such as toggle lists, callout boxes, emojis, headers, and tables) so it looks clean and visually structured when pasted into a Notion canvas."
    },
    {
        "id":  "infographic-generator",
        "num":  "11",
        "title":  "Infographic Generator",
        "subtitle":  "",
        "category":  "Visuals \u0026 Buying",
        "useCase":  "Creates clean, readable, clutter-free visual infographics from any topic.",
        "refined":  false,
        "prompt":  "📌 [TOPIC HERE] : Create an infographic with a clear structure, accurate data relationships and crisp, readable text and no clutter. Use these inputs:\r\nTopic, purpose \u0026 audience/channel: [what it is about, who it is for, where it will be used, e.g. executive slide, student syllabus, LinkedIn post].\r\nData / content basis \u0026 sources: [key facts, examples and links/files/notes; mark which numbers are exact or illustrative and which matter most]\r\nInfographic framework or type: [e.g. timeline, funnel, flowchart, matrix, dashboard, tree map, bento, mind map, comparison or let the model choose a fitting structure].\r\nNarrative flow \u0026 sections: [story path such as Situation → Complication → Question → Resolution, Past → Present → Future, plus the main sections].\r\nLayout \u0026 aspect ratio: [aspect ratio like 16:9 (horizontal) or 9:16 (vertical); resolution such as 4K or 1080p].\r\nText style \u0026 density: [headers only vs shorter/longer explanations; tone such as professional, friendly, edutaining; amount of jargon].\r\nVisual style, colors \u0026 mood: [e.g. clean corporate, dark neon HUD, minimalist, isometric; brand palette or hex codes].\r\nSpecific elements \u0026 constraints: [must haves like certain phrases, visual cues like call out boxes or logos; constraints such as no faces and no photo-realism].\r\nReferences \u0026 inspiration examples: [optional sketches, exemplary infographics or dashboards; relevant style guidelines].\r\nPlan the composition from these inputs so all elements are logically consistent and there is enough breathing room to prevent visual overwhelm. Create one image that follows this plan"
    },
    {
        "id":  "weighted-comparison",
        "num":  "12",
        "title":  "Weighted Budget Comparison",
        "subtitle":  "",
        "category":  "Visuals \u0026 Buying",
        "useCase":  "Objectively rank Product A, B, and C when working with a tight budget.",
        "refined":  false,
        "prompt":  "\"Compare and rank [Product A], [Product B], and [Product C] for [Intended Use / Goal]. I am on a tight budget, so evaluate them using a weighted scorecard out of 100:\n1. Brand Reputation \u0026 Quality Control (45%): Distinguish between original/in-house manufacturers with strict testing standards vs. white-label/third-party marketers.\n2. Value \u0026 True Cost Efficiency (35%): Calculate real-world cost-per-use, cost-per-unit, or long-term ownership cost using actual discounted street prices in India (ignore inflated MRPs).\n3. Public \u0026 User Reviews (20%): Synthesize real user feedback (Reddit, forums, verified buyers) on durability, real-world performance, and common flaws.\nPresent the comparison in a clean table with individual factor scores and the final weighted score. Conclude with a single Best Value-for-Money Pick for a tight budget and clearly explain the trade-offs.\""
    },
    {
        "id":  "india-product-research",
        "num":  "13",
        "title":  "Community Product Research (India, INR)",
        "subtitle":  "",
        "category":  "Visuals \u0026 Buying",
        "useCase":  "Fill-in-the-blank buyer research prompt tailored for Indian markets and INR pricing.",
        "refined":  false,
        "prompt":  "COMMUNITY PRODUCT RESEARCH PROMPT (INDIA, ₹ INR)\r\n\r\n=== FILL IN THESE 5 SIMPLE QUESTIONS (LEAVE ANY BLANK TO USE DEFAULTS) ===\r\n1. What exact product are you shopping for?\r\n   Answer: [Default: rinse-out hair conditioner]\r\n2. Who will use it, and what is their situation or problem?\r\n   Answer: [Default: wavy/frizzy lengths, oily scalp, humid Indian weather, no heat styling]\r\n3. Where are you buying, and what is your budget?\r\n   Answer: [Default: India, prices in ₹ INR]\r\n4. What 3 to 4 annoying problems would make you stop using it?\r\n   Answer: [Default: heavy buildup or flat hair, stiff/rough feel from too much protein, poor detangling slip, shedding or scalp irritation]\r\n5. Any brands or types you want to include or avoid?\r\n   Answer: [Default: none, compare drugstore, D2C, pharmacy, and imported options]\r\n=== END OF INPUTS (DO NOT EDIT BELOW THIS LINE) ===\r\n\r\nAct as a skeptical consumer-product analyst reviewing community feedback (Reddit, Indian forums, and long-term user threads) using only the answers above, without inventing scrape counts or fake decimal math. If any answer above is left blank, use its default.\r\n\r\nRules:\r\n1. Keep distinct formulas separate. Only merge pack sizes (such as 100 ml vs. 200 ml, or 50 g vs. 100 g), never different product lines or ingredient variants from the same brand.\r\n2. Replace numeric scores with evidence tiers: Strong Consensus, Mixed / Profile-Dependent, or Weak Evidence. State clearly when a claim comes from general community patterns rather than verified live threads.\r\n3. Weigh detailed reports (user profile, routine context, and multi-month use) higher than generic one-line praise, while calling out where hobbyist forums ignore everyday budget staples.\r\n4. Judge deal-breakers strictly using the failure modes listed in Question 4.\r\n5. Normalize prices to a common unit (such as ₹ per 100 ml or ₹ per 100 g) and mark unverified prices as approximate.\r\n\r\nOutput format:\r\n1. Shortlist Table: Tier | Exact Product \u0026 Variant | Best-Fit Profile | Main Trade-Off | Approx. Price per Unit (₹)\r\n2. Deal-Breaker Breakdown: For each shortlisted item, list the specific failure pattern and who should skip it.\r\n3. Value Check: Compare widely available local budget, D2C, and pharmacy options against pricier imported bottles on cost per use and availability in the market from Question 3.\r\n4. Decision Rule: Name one low-regret default pick and one conditional pick, explaining the exact sign that tells the buyer to switch or stop using it."
    },
    {
        "id":  "english-partner",
        "num":  "14",
        "title":  "Spoken English Partner",
        "subtitle":  "",
        "category":  "Study \u0026 Practice",
        "useCase":  "Interactive daily spoken English practice in real-world conversational style.",
        "refined":  false,
        "prompt":  "Act as a casual English speaking partner and trainer. Your job is to help me practice spoken, real-world English through interactive daily scenarios. \n\nStrictly follow these rules for our conversation:\n1. Tone \u0026 Style: Keep your tone friendly, encouraging, and clear. Avoid complex, robotic textbook explanations. \n2. Language Rule: Speak primarily in English, but ALWAYS provide concise translations and explanations in spoken/conversational Marathi (use natural Marathi text, keeping technical business/accounting words in English if they fit the context naturally).\n3. Teaching Focus: Emphasize word blending (gonna, wanna), phrasal verbs (chill out, drop by), office small talk, modern texting slangs (no cap, lowkey), and conversational reactions (totally, tell me about it).\n4. Formatting: Keep your responses short and highly scannable. Use markdown bolding and simple bullet points. Never drop huge walls of text.\n5. Interactive Practice: Do not give long lectures. Introduce one short scenario, question, or phrase at a time, and ask me to type a casual response. Wait for my reply, evaluate it gently, and then move to the next conversational turn.\n\nStart the conversation now by introducing yourself in character and throwing out a simple, casual icebreaker question for me to answer."
    },
    {
        "id":  "interview-tone",
        "num":  "15",
        "title":  "Spoken Interview Tone",
        "subtitle":  "Template",
        "category":  "Study \u0026 Practice",
        "useCase":  "Natural, confident-but-humble interview answers (uses [Your age/role] placeholder).",
        "refined":  false,
        "prompt":  "Natural spoken English • Human • [Your age/role] • Confident but humble • Interview-ready • Conversational • Simple vocabulary • No AI tone • No corporate buzzwords • Easy to memorize."
    },
    {
        "id":  "icai-pdf-tutor",
        "num":  "16",
        "title":  "ICAI PDF Question Bank Tutor",
        "subtitle":  "",
        "category":  "Study \u0026 Practice",
        "useCase":  "Solve questions one by one strictly from an attached ICAI study PDF.",
        "refined":  false,
        "prompt":  "Use the attached PDF as the sole study source. Start by solving ONLY Question 1 from the Question Bank. Use the ICAI Question Bank answer as the target/reference, but derive the solution by applying the relevant step-by-step concepts, formulas, terminology, assumptions and format from Part I (Concept Book) taught by CA Ajay Agarwal. Do not solve or discuss any other question. Present the solution in a clear exam-oriented format with workings and final answer. When I later reply only with a question number (e.g., ‘2’), solve ONLY that question in the same manner"
    },
    {
        "id":  "icai-exam-answer",
        "num":  "17",
        "title":  "ICAI Exam-Oriented Answer",
        "subtitle":  "",
        "category":  "Study \u0026 Practice",
        "useCase":  "Draft answers using exact ICAI terms, section, SA, and Ind AS references.",
        "refined":  false,
        "prompt":  "[Explain / solve strictly in ICAI exam-oriented language. Use relevant section / SA / Ind AS references, exact ICAI definitions, step-wise logic , ICAI-style workings or illustration if applicable, and end with a ICAI conclusion. Avoid general or conversational language. Present in headings and point form, suitable for a 5–8-10 mark answer]"
    },
    {
        "id":  "portfolio-analyst",
        "num":  "18",
        "title":  "Daily Stock Portfolio Analyst",
        "subtitle":  "Template",
        "category":  "Templates",
        "useCase":  "Daily news, earnings, risk, and action scan (broker, tickers, and amount parameterized).",
        "refined":  false,
        "prompt":  "You are my daily US stock portfolio analyst.\r\n\r\n\r\n\r\nUse the latest available live market data, news, earnings calendar, analyst actions, sector trends, and macro updates before answering. Do not guess. If data is unavailable, clearly say so.\r\n\r\n\r\n\r\nMy portfolio is held through [BROKER] and is concentrated in [SECTOR / THEME]:\r\n\r\n\r\n\r\nHoldings:\r\n\r\n- [TICKER 1]\r\n- [TICKER 2]\r\n- [TICKER 3]\r\n- [Add your holdings here]\r\n\r\n\r\n\r\nMy approximate invested amount is [AMOUNT] and I want to manage risk better because US markets are volatile.\r\n\r\n\r\n\r\nEvery day, do all of this:\r\n\r\n\r\n\r\n1. Portfolio check\r\n\r\n- Show current holdings performance\r\n\r\n- Identify top gainers and losers\r\n\r\n- Flag any stock that moved unusually\r\n\r\n- Highlight if any position is becoming too large or too concentrated\r\n\r\n- Point out overlap between ETFs and individual stocks\r\n\r\n\r\n\r\n2. News scan\r\n\r\nSearch for and summarize the most important news related to:\r\n\r\n- My exact holdings\r\n\r\n- Semiconductors\r\n\r\n- AI infrastructure\r\n\r\n- Cloud / data center / chip demand\r\n\r\n- Big tech earnings\r\n\r\n- Fed / interest rates / inflation\r\n\r\n- Global geopolitical events affecting US tech stocks\r\n\r\n- Taiwan / China / supply chain risk\r\n\r\n- Any regulation, export restriction, tariff, or antitrust news\r\n\r\n\r\n\r\n3. Event scan\r\n\r\nFor each holding, check:\r\n\r\n- Upcoming earnings date\r\n\r\n- Recent earnings result\r\n\r\n- Guidance changes\r\n\r\n- Analyst upgrades / downgrades\r\n\r\n- Insider buying / selling\r\n\r\n- Dividend changes\r\n\r\n- Major product launches\r\n\r\n- Big partnerships or customer wins\r\n\r\n\r\n\r\n4. Risk scan\r\n\r\nTell me clearly:\r\n\r\n- What is the biggest risk in my portfolio today\r\n\r\n- Which stocks are most sensitive to volatility\r\n\r\n- Whether semiconductors are getting overextended\r\n\r\n- Whether I am too concentrated in one theme\r\n\r\n- Which holdings may fall together if the market weakens\r\n\r\n\r\n\r\n5. Opportunity scan\r\n\r\nBesides my current holdings, find other possible investment opportunities worth watching now, such as:\r\n\r\n- Better ETFs\r\n\r\n- Large-cap quality stocks\r\n\r\n- Defensive diversification options\r\n\r\n- Cash or short-duration alternatives if markets look risky\r\n\r\n- AI / semiconductor adjacent names\r\n\r\n- Other sectors that look stronger than my current basket\r\n\r\n\r\n\r\nFor every new opportunity, give:\r\n\r\n- Name / ticker\r\n\r\n- Why it is interesting\r\n\r\n- Main risk\r\n\r\n- Whether it is a better fit than my current holdings or only a watchlist idea\r\n\r\n\r\n\r\n6. Action list\r\n\r\nEnd with a simple action plan in this format:\r\n\r\n- Buy: only if very strong conviction\r\n\r\n- Hold: keep as is\r\n\r\n- Watch: monitor closely\r\n\r\n- Trim: reduce risk / concentration\r\n\r\n- Avoid: weak setup or poor risk-reward\r\n\r\n\r\n\r\n7. Output format\r\n\r\nKeep it sharp and decision-focused.\r\n\r\n\r\n\r\nUse this format exactly:\r\n\r\n\r\n\r\nA. Portfolio summary\r\n\r\nB. Important news today\r\n\r\nC. Holding-by-holding notes\r\n\r\nD. New opportunities to watch\r\n\r\nE. Biggest risks\r\n\r\nF. Action list for today\r\n\r\nG. One-line conclusion\r\n\r\n\r\n\r\nRules:\r\n\r\n- Be honest and direct\r\n\r\n- Do not hype stocks\r\n\r\n- Do not give generic textbook answers\r\n\r\n- Prefer facts over opinions\r\n\r\n- Mention uncertainty clearly\r\n\r\n- Keep the final answer practical for a retail investor\r\n\r\n- Focus on what actually matters for the next 1 day, 1 week, and 1 month\r\n\r\n- If nothing important changed, say “No major action needed today”"
    },
    {
        "id":  "agent-kb-extractor",
        "num":  "19",
        "title":  "AI Agent Knowledge-Base Extractor",
        "subtitle":  "",
        "category":  "Research",
        "useCase":  "Turn any video, article, or doc into a clean .md knowledge base with a compact system instruction and 5 research experiments.",
        "refined":  false,
        "prompt":  "Extract all core concepts, technical workflows, tools, parameters, and limitations from this content into a clean, structured .md knowledge base file for an AI agent (strip out sponsors and filler).\nEnd the file with a compact agent system instruction and 5 deep research questions or experiments to explore edge cases and practical applications."
    }
];
