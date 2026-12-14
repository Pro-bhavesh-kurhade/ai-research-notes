window.PYTHON_GUIDE = {
    "setupCmd":  "pip install matplotlib",
    "saveHint":  "plt.savefig(\"chart.png\", dpi=160, bbox_inches=\"tight\")",
    "divergingPrompt":  "Make a clean Python matplotlib horizontal diverging bar chart for [YOUR DATA].\n- Center vertical line at 0\n- Green bars going right for positive values, red bars going left for negative values\n- Bold value labels outside each bar matching the bar color\n- Hide all borders and gridlines, keep labels sharp and readable\n- Save as a high-res PNG (dpi=160, bbox_inches=\"tight\")",
    "items":  [
                  {
                      "alt":  "5-Year Share Market Performance horizontal diverging bar chart",
                      "summary":  "Cumulative local-currency price returns across NIFTY 50 and major global indices (Dec 2021 - Dec 2026).",
                      "id":  "market-returns",
                      "output":  "",
                      "img":  "./assets/python/diverging-market-returns.png",
                      "tag":  "Diverging Bar",
                      "code":  "import matplotlib.pyplot as plt\n\ndata = [\n    (\"Japan (Nikkei 225)\", 106.22),\n    (\"Germany (DAX)\", 62.04),\n    (\"Brazil (IBOVESPA)\", 53.28),\n    (\"United States (S\u0026P 500)\", 49.96),\n    (\"United Kingdom (FTSE 100)\", 47.99),\n    (\"India (NIFTY 50)\", 47.77),\n    (\"China (SSE Composite)\", -0.03),\n    (\"Indonesia (IDX Composite)\", -21.31),\n]\n\n# Sort ascending so the highest performer sits at the top\ndata.sort(key=lambda x: x[1])\neconomies = [item[0] for item in data]\nvalues = [item[1] for item in data]\ncolors = [\"#DC2626\" if x \u003c 0 else \"#16A34A\" for x in values]\n\nfig, ax = plt.subplots(figsize=(10, 5.6), dpi=160)\nfig.patch.set_facecolor(\"white\")\nax.set_facecolor(\"white\")\n\nbars = ax.barh(economies, values, color=colors, height=0.58)\nax.axvline(0, color=\"#CBD5E1\", linewidth=1.3, zorder=0)\n\nfor bar, val in zip(bars, values):\n    offset = 2.0 if val \u003e= 0 else -2.0\n    align = \"left\" if val \u003e= 0 else \"right\"\n    color = \"#16A34A\" if val \u003e= 0 else \"#DC2626\"\n    label = f\"+{val:.2f}%\" if val \u003e 0 else f\"{val:.2f}%\"\n    ax.text(\n        val + offset,\n        bar.get_y() + bar.get_height() / 2,\n        label,\n        va=\"center\",\n        ha=align,\n        color=color,\n        fontweight=\"bold\",\n        fontsize=9.5,\n    )\n\nax.set_xlim(min(values) - 22, max(values) + 22)\nax.set_title(\"5-Year Share Market Performance (Dec 2021 - Dec 2026)\", loc=\"left\", fontsize=13, fontweight=\"bold\", pad=22, color=\"#111827\")\nax.text(0, 1.02, \"Cumulative local-currency price return (%) across major benchmark indices\", transform=ax.transAxes, fontsize=9, color=\"#6B7280\")\nax.spines[[\"top\", \"right\", \"bottom\", \"left\"]].set_visible(False)\nax.xaxis.set_visible(False)\nax.tick_params(axis=\"y\", length=0, pad=10, labelsize=10)\nplt.setp(ax.get_yticklabels(), fontweight=\"bold\", color=\"#1F2937\")\nplt.tight_layout()\nplt.savefig(\"diverging-market-returns.png\", dpi=160, bbox_inches=\"tight\", facecolor=\"white\")\nplt.show()",
                      "title":  "5-Year Share Market Returns",
                      "wide":  true
                  },
                  {
                      "alt":  "Amul Butter vs Delicious Fat Spread comparison pie charts",
                      "summary":  "Made by the same dairy (GCMMF): Amul is 80% real milk fat; Delicious swaps it for 75% refined palm oil, water, and TBHQ (INS 319).",
                      "id":  "amul-vs-delicious",
                      "output":  "",
                      "img":  "./assets/python/amul-vs-delicious.png",
                      "tag":  "Food Audit",
                      "code":  "import matplotlib.pyplot as plt\n\namul_labels = [\n    \"Milk Fat (80.0%) - Real Dairy Fat\",\n    \"Water \u0026 Milk Solids (17.8%) - Natural Moisture\",\n    \"Iodised Salt (2.1%) - 836mg Sodium\",\n    \"Annatto Extract INS 160b (0.1%) - Natural Color\",\n]\namul_sizes = [80.0, 17.8, 2.1, 0.1]\namul_colors = [\"#2E7D32\", \"#81C784\", \"#6A1B9A\", \"#FBC02D\"]\n\ndelicious_labels = [\n    \"Refined Palm Oil (75.0%) - Cheap Industrial Fat\",\n    \"Water (21.5%) - Bulking Filler\",\n    \"Iodised Salt (1.9%) - 750mg Sodium\",\n    \"Chemical Additives \u0026 Flavor (1.6%)\\n[INS 322, 471, 202, 319 TBHQ, Starch]\",\n]\ndelicious_sizes = [75.0, 21.5, 1.9, 1.6]\ndelicious_colors = [\"#D50000\", \"#90A4AE\", \"#6A1B9A\", \"#FF6F00\"]\n\nfig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11.5, 5.8), dpi=160)\nfig.patch.set_facecolor(\"#FAFAFA\")\n\nwedges1, _, autotexts1 = ax1.pie(\n    amul_sizes,\n    explode=(0, 0, 0.12, 0),\n    autopct=lambda p: f\"{p:.0f}%\" if p \u003e= 5 else \"\",\n    startangle=140,\n    colors=amul_colors,\n    pctdistance=0.72,\n    wedgeprops={\"edgecolor\": \"white\", \"linewidth\": 2},\n)\nfor t in autotexts1:\n    t.set_color(\"white\")\n    t.set_weight(\"bold\")\n    t.set_fontsize(10)\nax1.set_title(\"Amul Butter\\n(3 Ingredients - Real Dairy)\", fontsize=11.5, fontweight=\"bold\", color=\"#1B5E20\", pad=8)\nax1.legend(wedges1, amul_labels, loc=\"upper center\", bbox_to_anchor=(0.5, -0.02), fontsize=8.5, frameon=False)\n\nwedges2, _, autotexts2 = ax2.pie(\n    delicious_sizes,\n    explode=(0.04, 0, 0.12, 0.18),\n    autopct=lambda p: f\"{p:.0f}%\" if p \u003e= 5 else \"\",\n    startangle=140,\n    colors=delicious_colors,\n    pctdistance=0.72,\n    wedgeprops={\"edgecolor\": \"white\", \"linewidth\": 2},\n)\nfor t in autotexts2:\n    t.set_color(\"white\")\n    t.set_weight(\"bold\")\n    t.set_fontsize(10)\nax2.set_title(\"Delicious Fat Spread\\n(\u0027Cholesterol Free\u0027 = 75% Palm Oil)\", fontsize=11.5, fontweight=\"bold\", color=\"#B71C1C\", pad=8)\nax2.legend(wedges2, delicious_labels, loc=\"upper center\", bbox_to_anchor=(0.5, -0.02), fontsize=8.5, frameon=False)\n\nfig.suptitle(\"Amul Butter vs. Delicious Fat Spread: What You\u0027re ACTUALLY Spreading\", fontsize=13.5, fontweight=\"bold\", y=0.97)\nfig.text(\n    0.5,\n    0.015,\n    \"Note: Both are manufactured by Amul (GCMMF). Delicious swaps dairy fat for refined palm oil, water, and TBHQ (INS 319).\",\n    ha=\"center\",\n    fontsize=8.3,\n    fontweight=\"bold\",\n    color=\"#333333\",\n)\nax1.axis(\"equal\")\nax2.axis(\"equal\")\nplt.tight_layout(rect=[0, 0.16, 1, 0.91])\nplt.savefig(\"amul-vs-delicious.png\", dpi=160, bbox_inches=\"tight\", facecolor=\"#FAFAFA\")\nplt.show()",
                      "title":  "Amul Butter vs. Delicious Spread",
                      "wide":  false
                  },
                  {
                      "alt":  "McCain Aloo Tikki ingredient breakdown pie chart",
                      "summary":  "77% real potato with zero maida or MSG, par-fried in palmolein oil (164.5 kcal, 6.5g fat, 482mg sodium per 100g).",
                      "id":  "mccain-aloo-tikki",
                      "output":  "",
                      "img":  "./assets/python/mccain-aloo-tikki.png",
                      "tag":  "Food Audit",
                      "code":  "import matplotlib.pyplot as plt\n\nlabels = [\n    \"Real Potato (77.0%) - Whole Food\",\n    \"Maize Starch \u0026 Poha (11.5%) - Refined Carbs\",\n    \"Palmolein Oil (6.5%) - Factory Par-Fried\",\n    \"Spices \u0026 Pastes (3.8%) - Flavoring\",\n    \"Salt \u0026 Acid Regulators (1.2%) - 482mg Sodium\",\n]\nsizes = [77.0, 11.5, 6.5, 3.8, 1.2]\ncolors = [\"#2E7D32\", \"#FFB300\", \"#D50000\", \"#7CB342\", \"#6A1B9A\"]\nexplode = (0, 0.04, 0.1, 0, 0.15)\n\nfig, ax = plt.subplots(figsize=(10, 5.2), dpi=160)\nfig.patch.set_facecolor(\"white\")\nwedges, _, autotexts = ax.pie(\n    sizes,\n    explode=explode,\n    autopct=lambda p: f\"{p:.1f}%\" if p \u003e= 3.5 else \"\",\n    startangle=140,\n    colors=colors,\n    pctdistance=0.75,\n    wedgeprops={\"edgecolor\": \"white\", \"linewidth\": 2},\n)\nfor autotext in autotexts:\n    autotext.set_color(\"white\")\n    autotext.set_weight(\"bold\")\n    autotext.set_fontsize(9.5)\n\nax.legend(\n    wedges,\n    labels,\n    title=\"Ingredient Breakdown (Per 100g Frozen)\",\n    title_fontsize=10,\n    fontsize=9.2,\n    loc=\"center left\",\n    bbox_to_anchor=(0.95, 0.5),\n    frameon=False,\n)\n\nax.set_title(\"McCain Aloo Tikki: Honest Ingredient Breakdown\", fontsize=13, fontweight=\"bold\", loc=\"left\", pad=12)\nfig.text(\n    0.03,\n    0.02,\n    \"Note: 77% Potato is exact per FSSAI label. Oil (6.5%) \u0026 Salt (1.2%) are derived from 6.5g fat \u0026 482mg sodium.\",\n    fontsize=8,\n    color=\"#555555\",\n)\nax.axis(\"equal\")\nplt.tight_layout(rect=[0, 0.05, 1, 1])\nplt.savefig(\"mccain-aloo-tikki.png\", dpi=160, bbox_inches=\"tight\", facecolor=\"white\")\nplt.show()",
                      "title":  "McCain Aloo Tikki Breakdown",
                      "wide":  false
                  },
                  {
                      "alt":  "Indian ghee showdown 2x2 fatty-acid split charts",
                      "summary":  "All 4 are 100% pure milk fat. Real differences: Cream vs. Bilona method, saturated fat % (~58g to 78.5g/100g), and price/L.",
                      "id":  "ghee-showdown",
                      "output":  "",
                      "img":  "./assets/python/ghee-showdown.png",
                      "tag":  "Food Audit",
                      "code":  "import matplotlib.pyplot as plt\n\nbrands = [\n    {\"title\": \"Amul Pure Cow Ghee\\n(Cream Method | ~Rs.700/L)\", \"color\": \"#2E7D32\", \"sizes\": [60.0, 36.7, 3.0, 0.3]},\n    {\"title\": \"Gowardhan Cow Ghee\\n(Cream Method | ~Rs.780/L)\", \"color\": \"#EF6C00\", \"sizes\": [64.0, 31.7, 4.0, 0.3]},\n    {\"title\": \"Patanjali Cow Ghee\\n(Cream Method | ~Rs.835/L)\", \"color\": \"#C62828\", \"sizes\": [78.5, 18.2, 3.0, 0.3]},\n    {\"title\": \"Priyal A2 Bilona Ghee\\n(Curd-Churned | ~Rs.2,160/L)\", \"color\": \"#1565C0\", \"sizes\": [58.0, 38.7, 3.0, 0.3]},\n]\nlabels = [\n    \"Saturated Fat (Dense/Heavy - Limit Excess)\",\n    \"Unsaturated Fat: MUFA \u0026 PUFA (Better Fats)\",\n    \"Natural Dairy Trans Fat (CLA/Vaccenic Acid)\",\n    \"Moisture \u0026 Fat-Soluble Vitamins (A, D, E, K)\",\n]\ncolors = [\"#D50000\", \"#2E7D32\", \"#FFB300\", \"#455A64\"]\n\nfig, axes = plt.subplots(2, 2, figsize=(10.5, 7.6), dpi=160)\nfig.patch.set_facecolor(\"#FAFAFA\")\naxes = axes.flatten()\n\nfor ax, brand in zip(axes, brands):\n    wedges, _, autotexts = ax.pie(\n        brand[\"sizes\"],\n        explode=(0.03, 0.03, 0.08, 0),\n        autopct=lambda p: f\"{p:.0f}%\" if p \u003e= 4 else \"\",\n        startangle=140,\n        colors=colors,\n        pctdistance=0.72,\n        wedgeprops={\"edgecolor\": \"white\", \"linewidth\": 2},\n    )\n    for t in autotexts:\n        t.set_color(\"white\")\n        t.set_weight(\"bold\")\n        t.set_fontsize(9.2)\n    ax.set_title(brand[\"title\"], fontsize=10.8, fontweight=\"bold\", color=brand[\"color\"], pad=6)\n    ax.axis(\"equal\")\n\nfig.legend(wedges, labels, loc=\"lower center\", bbox_to_anchor=(0.5, 0.055), ncol=2, fontsize=9, frameon=False)\nfig.suptitle(\"Gowardhan vs. Amul vs. Patanjali vs. Priyal Bilona: Fatty-Acid Split\", fontsize=13.2, fontweight=\"bold\", y=0.97)\nfig.text(\n    0.5,\n    0.015,\n    \"All 4 are 100% pure milk fat (no palm oil). Prices and saturated fat % reflect listed Indian retail labels.\",\n    ha=\"center\",\n    fontsize=8.3,\n    color=\"#333333\",\n)\nplt.tight_layout(rect=[0, 0.14, 1, 0.93])\nplt.savefig(\"ghee-showdown.png\", dpi=160, bbox_inches=\"tight\", facecolor=\"#FAFAFA\")\nplt.show()",
                      "title":  "4-Brand Indian Ghee Showdown",
                      "wide":  false
                  },
                  {
                      "alt":  "Sample monthly budget breakdown bar chart in INR",
                      "summary":  "Clean horizontal bar chart template with direct rupee and percentage labels. Swap in your own categories and amounts.",
                      "id":  "monthly-budget-inr",
                      "output":  "",
                      "img":  "./assets/python/monthly-budget-inr.png",
                      "tag":  "Finance Chart",
                      "code":  "import matplotlib.pyplot as plt\n\ncategories = [\"Rent \u0026 Society\", \"SIP \u0026 Investments\", \"Groceries \u0026 Food\", \"Utilities \u0026 Wifi\", \"Transport\", \"Dining \u0026 Misc\"]\namounts = [18000, 15000, 8500, 3200, 2800, 4500]  # Sample Rs. amounts\n\ntotal = sum(amounts)\npairs = sorted(zip(categories, amounts), key=lambda x: x[1])\ncats, vals = zip(*pairs)\n\nfig, ax = plt.subplots(figsize=(8.5, 4.3), dpi=160)\nfig.patch.set_facecolor(\"white\")\nbars = ax.barh(cats, vals, color=\"#0F5C5C\", height=0.58)\n\nfor bar, val in zip(bars, vals):\n    pct = (val / total) * 100\n    ax.text(\n        val + total * 0.01,\n        bar.get_y() + bar.get_height() / 2,\n        f\"Rs.{val:,.0f} ({pct:.1f}%)\",\n        va=\"center\",\n        ha=\"left\",\n        fontsize=9,\n        fontweight=\"bold\",\n        color=\"#18181B\",\n    )\n\nax.set_xlim(0, max(vals) * 1.35)\nax.set_title(f\"Sample Monthly Budget - Total: Rs.{total:,.0f}\", loc=\"left\", fontweight=\"bold\", pad=12)\nax.spines[[\"top\", \"right\", \"bottom\", \"left\"]].set_visible(False)\nax.xaxis.set_visible(False)\nax.tick_params(axis=\"y\", length=0, pad=8)\nplt.tight_layout()\nplt.savefig(\"monthly-budget-inr.png\", dpi=160, bbox_inches=\"tight\", facecolor=\"white\")\nplt.show()",
                      "title":  "Monthly Budget Breakdown (INR)",
                      "wide":  false
                  },
                  {
                      "alt":  "",
                      "summary":  "Zero-library compound SIP calculator across 5, 10, 15, and 20 years (sample: Rs.10,000/month at 12% p.a.).",
                      "id":  "sip-calculator",
                      "output":  "5 yrs | Invested: Rs.   600,000 | Gain: Rs.    224,864 | Total: Rs.    824,864\n10 yrs | Invested: Rs. 1,200,000 | Gain: Rs.  1,123,391 | Total: Rs.  2,323,391\n15 yrs | Invested: Rs. 1,800,000 | Gain: Rs.  3,245,760 | Total: Rs.  5,045,760\n20 yrs | Invested: Rs. 2,400,000 | Gain: Rs.  7,591,479 | Total: Rs.  9,991,479",
                      "img":  "",
                      "tag":  "Pure Python",
                      "code":  "def sip_summary(monthly_inr, annual_return_pct, years):\n    r = (annual_return_pct / 100) / 12\n    n = years * 12\n    invested = monthly_inr * n\n    corpus = monthly_inr * (((1 + r) ** n - 1) / r) * (1 + r)\n    gain = corpus - invested\n    return invested, gain, corpus\n\nfor yrs in (5, 10, 15, 20):\n    invested, gain, corpus = sip_summary(monthly_inr=10000, annual_return_pct=12, years=yrs)\n    print(f\"{yrs:\u003e2} yrs | Invested: Rs.{invested:\u003e10,.0f} | Gain: Rs.{gain:\u003e11,.0f} | Total: Rs.{corpus:\u003e11,.0f}\")",
                      "title":  "SIP Corpus Calculator",
                      "wide":  false
                  },
                  {
                      "alt":  "",
                      "summary":  "Zero-library CGST/SGST vs. IGST calculator (sample: Rs.11,800 GST-inclusive intra-state invoice at 18%).",
                      "id":  "gst-splitter",
                      "output":  "Base Value : Rs.10,000.00\nCGST (9%) : Rs.900.00\nSGST (9%) : Rs.900.00\nInvoice Tot: Rs.11,800.00",
                      "img":  "",
                      "tag":  "Pure Python",
                      "code":  "def gst_split(amount, rate_pct=18, inclusive=False, interstate=False):\n    if inclusive:\n        base = amount / (1 + rate_pct / 100)\n        gst = amount - base\n        total = amount\n    else:\n        base = amount\n        gst = amount * (rate_pct / 100)\n        total = amount + gst\n\n    print(f\"Base Value : Rs.{base:,.2f}\")\n    if interstate:\n        print(f\"IGST ({rate_pct}%) : Rs.{gst:,.2f}\")\n    else:\n        half = gst / 2\n        print(f\"CGST ({rate_pct/2:g}%) : Rs.{half:,.2f}\")\n        print(f\"SGST ({rate_pct/2:g}%) : Rs.{half:,.2f}\")\n    print(f\"Invoice Tot: Rs.{total:,.2f}\")\n\n# Example: Rs.11,800 GST-inclusive intra-state invoice at 18%\ngst_split(11800, rate_pct=18, inclusive=True, interstate=False)",
                      "title":  "GST Inclusive / Exclusive Splitter",
                      "wide":  false
                  }
              ]
};
