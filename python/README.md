# Python Visualization & Everyday Data Guide

Copy-paste `matplotlib` chart scripts, real visual output previews, honest Indian food-label audits, and practical INR/GST Python helpers. No setup bloat, just run and adapt.

> **Back to Hub:** [All AI Research Notes](../README.md) · **Live Site:** [pro-bhavesh-kurhade.github.io/ai-research-notes](https://pro-bhavesh-kurhade.github.io/ai-research-notes/)

## Quick Jump

| Section | What's Inside |
|---|---|
| [Quick Setup](#quick-setup) | Install `matplotlib` and save high-res PNGs |
| [1. Horizontal Diverging Bar Charts](#1-horizontal-diverging-bar-charts) | 1 simple prompt + clean 5-year Indian vs. global market returns chart with PNG preview |
| [2. Anti-Yes-Man Food Label Audits](#2-anti-yes-man-food-label-audits) | McCain Aloo Tikki, Amul vs. Delicious Spread, 4-Brand Ghee showdown (with PNG previews) |
| [3. Useful Indian-Context Examples](#3-useful-indian-context-examples) | INR Monthly Budget chart (with PNG preview), SIP Corpus Calculator, GST Splitter |

## Quick Setup

```bash
pip install matplotlib
```

To export any chart below as a crisp PNG instead of only previewing it on screen, replace `plt.show()` with:

```python
plt.savefig("chart.png", dpi=160, bbox_inches="tight")
```

## 1. Horizontal Diverging Bar Charts

A **Horizontal Diverging Bar Chart** (positive/negative horizontal bar chart) splits at a central vertical `0` line: positive values extend right in green, negative values extend left in red, bold matching labels sit outside each bar, and all chart borders stay hidden.

**Why code beats AI image generators:** `matplotlib` keeps every number, bar length, and label 100% mathematically accurate.

### Simple Reusable Prompt

```text
Make a clean Python matplotlib horizontal diverging bar chart for [YOUR DATA].
- Center vertical line at 0
- Green bars going right for positive values, red bars going left for negative values
- Bold value labels outside each bar matching the bar color
- Hide all borders and gridlines, keep labels sharp and readable
- Save as a high-res PNG (dpi=160, bbox_inches="tight")
```

### Example: 5-Year Indian vs. Global Share Market Returns (Dec 2021 - Dec 2026)

Cumulative local-currency price returns across major benchmark indices:

| Economy | Benchmark Index | 5-Year Return (%) | 5-Year CAGR (%) |
|---|---|---:|---:|
| Japan | Nikkei 225 | +106.22% | +15.58% |
| Germany | DAX | +62.04% | +10.13% |
| Brazil | IBOVESPA | +53.28% | +8.92% |
| United States | S&P 500 | +49.96% | +8.44% |
| United Kingdom | FTSE 100 | +47.99% | +8.15% |
| India | NIFTY 50 | +47.77% | +8.12% |
| China | SSE Composite | -0.03% | -0.01% |
| Indonesia | IDX Composite | -21.31% | -4.68% |

**Output Preview:**

![5-Year Share Market Performance Horizontal Diverging Bar Chart](./diverging-market-returns.png)

```python
import matplotlib.pyplot as plt

data = [
    ("Japan (Nikkei 225)", 106.22),
    ("Germany (DAX)", 62.04),
    ("Brazil (IBOVESPA)", 53.28),
    ("United States (S&P 500)", 49.96),
    ("United Kingdom (FTSE 100)", 47.99),
    ("India (NIFTY 50)", 47.77),
    ("China (SSE Composite)", -0.03),
    ("Indonesia (IDX Composite)", -21.31),
]

# Sort ascending so the highest performer sits at the top
data.sort(key=lambda x: x[1])
economies = [item[0] for item in data]
values = [item[1] for item in data]
colors = ["#DC2626" if x < 0 else "#16A34A" for x in values]

fig, ax = plt.subplots(figsize=(10, 5.6), dpi=160)
fig.patch.set_facecolor("white")
ax.set_facecolor("white")

bars = ax.barh(economies, values, color=colors, height=0.58)
ax.axvline(0, color="#CBD5E1", linewidth=1.3, zorder=0)

for bar, val in zip(bars, values):
    offset = 2.0 if val >= 0 else -2.0
    align = "left" if val >= 0 else "right"
    color = "#16A34A" if val >= 0 else "#DC2626"
    label = f"+{val:.2f}%" if val > 0 else f"{val:.2f}%"
    ax.text(
        val + offset,
        bar.get_y() + bar.get_height() / 2,
        label,
        va="center",
        ha=align,
        color=color,
        fontweight="bold",
        fontsize=9.5,
    )

ax.set_xlim(min(values) - 22, max(values) + 22)
ax.set_title("5-Year Share Market Performance (Dec 2021 - Dec 2026)", loc="left", fontsize=13, fontweight="bold", pad=22, color="#111827")
ax.text(0, 1.02, "Cumulative local-currency price return (%) across major benchmark indices", transform=ax.transAxes, fontsize=9, color="#6B7280")
ax.spines[["top", "right", "bottom", "left"]].set_visible(False)
ax.xaxis.set_visible(False)
ax.tick_params(axis="y", length=0, pad=10, labelsize=10)
plt.setp(ax.get_yticklabels(), fontweight="bold", color="#1F2937")
plt.tight_layout()
plt.savefig("diverging-market-returns.png", dpi=160, bbox_inches="tight", facecolor="white")
plt.show()
```

## 2. Anti-Yes-Man Food Label Audits

Honest FSSAI label and nutrition breakdowns of everyday Indian packaged foods, paired with clean, non-overlapping `matplotlib` pie charts.

### Formatting Rules That Keep Pie Charts Clean
- **External legends:** Move long labels out of tiny wedges using `bbox_to_anchor`.
- **Threshold percentages:** Use `autopct=lambda p: f'{p:.1f}%' if p >= 3.5 else ''` so narrow slices (`1.2%` sodium, `1.6%` additives) never overlap.
- **Warning color coding:**
  - `#2E7D32` (Forest Green) - Whole foods / healthier fats
  - `#FFB300` (Amber) - Refined starches / natural trans fats
  - `#D50000` (Red) - Palm oil / heavy saturated fat loads
  - `#6A1B9A` / `#FF6F00` (Purple / Orange) - High sodium & synthetic additives

### Audit 1: McCain Crispons vs. McCain Aloo Tikki

- **McCain Crispons (Onion Rings):** NOVA 4 ultra-processed snack - **39.5% real onion** (+5% dehydrated onion), rest is refined wheat flour (*maida*), maize starch, **refined palm oil**, and flavor enhancers (**INS 627, INS 631**). Packs **263 kcal**, **14.43g fat**, and **479mg sodium** per 100g.
- **McCain Aloo Tikki (Burger Patty):** Cleaner recipe - **77% real potato**, maize starch, *poha*, and kitchen spices. **Zero maida, zero MSG**, only acidity regulators (**INS 260, INS 330**) from spice pastes. Still par-fried in **palmolein oil** (**164.5 kcal**, **6.5g fat**, **482mg sodium** per 100g).

**Output Preview:**

![McCain Aloo Tikki Honest Ingredient Breakdown](./mccain-aloo-tikki.png)

```python
import matplotlib.pyplot as plt

labels = [
    "Real Potato (77.0%) - Whole Food",
    "Maize Starch & Poha (11.5%) - Refined Carbs",
    "Palmolein Oil (6.5%) - Factory Par-Fried",
    "Spices & Pastes (3.8%) - Flavoring",
    "Salt & Acid Regulators (1.2%) - 482mg Sodium",
]
sizes = [77.0, 11.5, 6.5, 3.8, 1.2]
colors = ["#2E7D32", "#FFB300", "#D50000", "#7CB342", "#6A1B9A"]
explode = (0, 0.04, 0.1, 0, 0.15)

fig, ax = plt.subplots(figsize=(10, 5.2), dpi=160)
fig.patch.set_facecolor("white")
wedges, _, autotexts = ax.pie(
    sizes,
    explode=explode,
    autopct=lambda p: f"{p:.1f}%" if p >= 3.5 else "",
    startangle=140,
    colors=colors,
    pctdistance=0.75,
    wedgeprops={"edgecolor": "white", "linewidth": 2},
)
for autotext in autotexts:
    autotext.set_color("white")
    autotext.set_weight("bold")
    autotext.set_fontsize(9.5)

ax.legend(
    wedges,
    labels,
    title="Ingredient Breakdown (Per 100g Frozen)",
    title_fontsize=10,
    fontsize=9.2,
    loc="center left",
    bbox_to_anchor=(0.95, 0.5),
    frameon=False,
)

ax.set_title("McCain Aloo Tikki: Honest Ingredient Breakdown", fontsize=13, fontweight="bold", loc="left", pad=12)
fig.text(
    0.03,
    0.02,
    "Note: 77% Potato is exact per FSSAI label. Oil (6.5%) & Salt (1.2%) are derived from 6.5g fat & 482mg sodium.",
    fontsize=8,
    color="#555555",
)
ax.axis("equal")
plt.tight_layout(rect=[0, 0.05, 1, 1])
plt.savefig("mccain-aloo-tikki.png", dpi=160, bbox_inches="tight", facecolor="white")
plt.show()
```

### Audit 2: Amul Butter vs. Delicious Fat Spread

- **Amul Pasteurised Butter:** Real 3-ingredient dairy (**80% milk fat**, ~17.8% water/milk solids, **2.1% salt**, natural annatto **INS 160b**). Zero preservatives or vegetable oils.
- **Delicious Fat Spread:** Made by the same parent dairy (GCMMF) with a *"Cholesterol Free"* label, yet its #1 ingredient is **75% refined palm oil** + **21.5% water**, held together with **10+ additives** (INS 322, 471, 202, 330, synthetic antioxidant **TBHQ / INS 319**, starch, and butter flavoring).

**Output Preview:**

![Amul Butter vs. Delicious Fat Spread Comparison](./amul-vs-delicious.png)

```python
import matplotlib.pyplot as plt

amul_labels = [
    "Milk Fat (80.0%) - Real Dairy Fat",
    "Water & Milk Solids (17.8%) - Natural Moisture",
    "Iodised Salt (2.1%) - 836mg Sodium",
    "Annatto Extract INS 160b (0.1%) - Natural Color",
]
amul_sizes = [80.0, 17.8, 2.1, 0.1]
amul_colors = ["#2E7D32", "#81C784", "#6A1B9A", "#FBC02D"]

delicious_labels = [
    "Refined Palm Oil (75.0%) - Cheap Industrial Fat",
    "Water (21.5%) - Bulking Filler",
    "Iodised Salt (1.9%) - 750mg Sodium",
    "Chemical Additives & Flavor (1.6%)\n[INS 322, 471, 202, 319 TBHQ, Starch]",
]
delicious_sizes = [75.0, 21.5, 1.9, 1.6]
delicious_colors = ["#D50000", "#90A4AE", "#6A1B9A", "#FF6F00"]

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11.5, 5.8), dpi=160)
fig.patch.set_facecolor("#FAFAFA")

wedges1, _, autotexts1 = ax1.pie(
    amul_sizes,
    explode=(0, 0, 0.12, 0),
    autopct=lambda p: f"{p:.0f}%" if p >= 5 else "",
    startangle=140,
    colors=amul_colors,
    pctdistance=0.72,
    wedgeprops={"edgecolor": "white", "linewidth": 2},
)
for t in autotexts1:
    t.set_color("white")
    t.set_weight("bold")
    t.set_fontsize(10)
ax1.set_title("Amul Butter\n(3 Ingredients - Real Dairy)", fontsize=11.5, fontweight="bold", color="#1B5E20", pad=8)
ax1.legend(wedges1, amul_labels, loc="upper center", bbox_to_anchor=(0.5, -0.02), fontsize=8.5, frameon=False)

wedges2, _, autotexts2 = ax2.pie(
    delicious_sizes,
    explode=(0.04, 0, 0.12, 0.18),
    autopct=lambda p: f"{p:.0f}%" if p >= 5 else "",
    startangle=140,
    colors=delicious_colors,
    pctdistance=0.72,
    wedgeprops={"edgecolor": "white", "linewidth": 2},
)
for t in autotexts2:
    t.set_color("white")
    t.set_weight("bold")
    t.set_fontsize(10)
ax2.set_title("Delicious Fat Spread\n('Cholesterol Free' = 75% Palm Oil)", fontsize=11.5, fontweight="bold", color="#B71C1C", pad=8)
ax2.legend(wedges2, delicious_labels, loc="upper center", bbox_to_anchor=(0.5, -0.02), fontsize=8.5, frameon=False)

fig.suptitle("Amul Butter vs. Delicious Fat Spread: What You're ACTUALLY Spreading", fontsize=13.5, fontweight="bold", y=0.97)
fig.text(
    0.5,
    0.015,
    "Note: Both are manufactured by Amul (GCMMF). Delicious swaps dairy fat for refined palm oil, water, and TBHQ (INS 319).",
    ha="center",
    fontsize=8.3,
    fontweight="bold",
    color="#333333",
)
ax1.axis("equal")
ax2.axis("equal")
plt.tight_layout(rect=[0, 0.16, 1, 0.91])
plt.savefig("amul-vs-delicious.png", dpi=160, bbox_inches="tight", facecolor="#FAFAFA")
plt.show()
```

### Audit 3: Indian Ghee Showdown (100% Pure Milk Fat)

All four brands are 100% pure milk fat under FSSAI rules - the real differences are **processing method (Cream vs. Bilona)**, **saturated fat density**, and **price per liter**.

| Brand | Method & Source | Saturated Fat (per 100g) | Approx. Price/L | Honest Takeaway |
|---|---|---:|---:|---|
| **Amul Pure Ghee** | Cream separation (Pooled) | ~60.0g | ~₹700 | Best value everyday cream ghee |
| **Gowardhan Ghee** | Cream separation (Cow) | ~64.0g | ~₹780 | Slightly higher saturated fat than Amul |
| **Patanjali Cow Ghee** | Cream separation (Cow) | ~78.5g | ~₹835 | Highest saturated fat; cream process at a markup |
| **Priyal A2 Bilona** | Curd-churned (*Bilona*, Kankrej A2) | ~58.0g | ~₹1,250-₹2,160 | Authentic *dahi*-churned process (~25-30L milk per 1L ghee) |

**Output Preview:**

![Indian Ghee Showdown Fatty-Acid Split](./ghee-showdown.png)

```python
import matplotlib.pyplot as plt

brands = [
    {"title": "Amul Pure Cow Ghee\n(Cream Method | ~Rs.700/L)", "color": "#2E7D32", "sizes": [60.0, 36.7, 3.0, 0.3]},
    {"title": "Gowardhan Cow Ghee\n(Cream Method | ~Rs.780/L)", "color": "#EF6C00", "sizes": [64.0, 31.7, 4.0, 0.3]},
    {"title": "Patanjali Cow Ghee\n(Cream Method | ~Rs.835/L)", "color": "#C62828", "sizes": [78.5, 18.2, 3.0, 0.3]},
    {"title": "Priyal A2 Bilona Ghee\n(Curd-Churned | ~Rs.2,160/L)", "color": "#1565C0", "sizes": [58.0, 38.7, 3.0, 0.3]},
]
labels = [
    "Saturated Fat (Dense/Heavy - Limit Excess)",
    "Unsaturated Fat: MUFA & PUFA (Better Fats)",
    "Natural Dairy Trans Fat (CLA/Vaccenic Acid)",
    "Moisture & Fat-Soluble Vitamins (A, D, E, K)",
]
colors = ["#D50000", "#2E7D32", "#FFB300", "#455A64"]

fig, axes = plt.subplots(2, 2, figsize=(10.5, 7.6), dpi=160)
fig.patch.set_facecolor("#FAFAFA")
axes = axes.flatten()

for ax, brand in zip(axes, brands):
    wedges, _, autotexts = ax.pie(
        brand["sizes"],
        explode=(0.03, 0.03, 0.08, 0),
        autopct=lambda p: f"{p:.0f}%" if p >= 4 else "",
        startangle=140,
        colors=colors,
        pctdistance=0.72,
        wedgeprops={"edgecolor": "white", "linewidth": 2},
    )
    for t in autotexts:
        t.set_color("white")
        t.set_weight("bold")
        t.set_fontsize(9.2)
    ax.set_title(brand["title"], fontsize=10.8, fontweight="bold", color=brand["color"], pad=6)
    ax.axis("equal")

fig.legend(wedges, labels, loc="lower center", bbox_to_anchor=(0.5, 0.055), ncol=2, fontsize=9, frameon=False)
fig.suptitle("Gowardhan vs. Amul vs. Patanjali vs. Priyal Bilona: Fatty-Acid Split", fontsize=13.2, fontweight="bold", y=0.97)
fig.text(
    0.5,
    0.015,
    "All 4 are 100% pure milk fat (no palm oil). Prices and saturated fat % reflect listed Indian retail labels.",
    ha="center",
    fontsize=8.3,
    color="#333333",
)
plt.tight_layout(rect=[0, 0.14, 1, 0.93])
plt.savefig("ghee-showdown.png", dpi=160, bbox_inches="tight", facecolor="#FAFAFA")
plt.show()
```

## 3. Useful Indian-Context Examples

Practical scripts you can reuse for personal finance, monthly budgeting, and quick GST calculations. No real personal data required.

### A. Monthly Budget Breakdown (₹ INR)

**Output Preview:**

![Sample Monthly Budget Breakdown in INR](./monthly-budget-inr.png)

```python
import matplotlib.pyplot as plt

categories = ["Rent & Society", "SIP & Investments", "Groceries & Food", "Utilities & Wifi", "Transport", "Dining & Misc"]
amounts = [18000, 15000, 8500, 3200, 2800, 4500]  # Sample Rs. amounts

total = sum(amounts)
pairs = sorted(zip(categories, amounts), key=lambda x: x[1])
cats, vals = zip(*pairs)

fig, ax = plt.subplots(figsize=(8.5, 4.3), dpi=160)
fig.patch.set_facecolor("white")
bars = ax.barh(cats, vals, color="#0F5C5C", height=0.58)

for bar, val in zip(bars, vals):
    pct = (val / total) * 100
    ax.text(
        val + total * 0.01,
        bar.get_y() + bar.get_height() / 2,
        f"Rs.{val:,.0f} ({pct:.1f}%)",
        va="center",
        ha="left",
        fontsize=9,
        fontweight="bold",
        color="#18181B",
    )

ax.set_xlim(0, max(vals) * 1.35)
ax.set_title(f"Sample Monthly Budget - Total: Rs.{total:,.0f}", loc="left", fontweight="bold", pad=12)
ax.spines[["top", "right", "bottom", "left"]].set_visible(False)
ax.xaxis.set_visible(False)
ax.tick_params(axis="y", length=0, pad=8)
plt.tight_layout()
plt.savefig("monthly-budget-inr.png", dpi=160, bbox_inches="tight", facecolor="white")
plt.show()
```

### B. SIP Corpus Calculator (Pure Python - Zero Libraries)

```python
def sip_summary(monthly_inr, annual_return_pct, years):
    r = (annual_return_pct / 100) / 12
    n = years * 12
    invested = monthly_inr * n
    corpus = monthly_inr * (((1 + r) ** n - 1) / r) * (1 + r)
    gain = corpus - invested
    return invested, gain, corpus

for yrs in (5, 10, 15, 20):
    invested, gain, corpus = sip_summary(monthly_inr=10000, annual_return_pct=12, years=yrs)
    print(f"{yrs:>2} yrs | Invested: Rs.{invested:>10,.0f} | Gain: Rs.{gain:>11,.0f} | Total: Rs.{corpus:>11,.0f}")
```

**Sample Output:**

```text
 5 yrs | Invested: Rs.   600,000 | Gain: Rs.    224,864 | Total: Rs.    824,864
10 yrs | Invested: Rs. 1,200,000 | Gain: Rs.  1,123,391 | Total: Rs.  2,323,391
15 yrs | Invested: Rs. 1,800,000 | Gain: Rs.  3,245,760 | Total: Rs.  5,045,760
20 yrs | Invested: Rs. 2,400,000 | Gain: Rs.  7,591,479 | Total: Rs.  9,991,479
```

### C. GST Inclusive / Exclusive Splitter (Pure Python - Zero Libraries)

```python
def gst_split(amount, rate_pct=18, inclusive=False, interstate=False):
    if inclusive:
        base = amount / (1 + rate_pct / 100)
        gst = amount - base
        total = amount
    else:
        base = amount
        gst = amount * (rate_pct / 100)
        total = amount + gst

    print(f"Base Value : Rs.{base:,.2f}")
    if interstate:
        print(f"IGST ({rate_pct}%) : Rs.{gst:,.2f}")
    else:
        half = gst / 2
        print(f"CGST ({rate_pct/2:g}%) : Rs.{half:,.2f}")
        print(f"SGST ({rate_pct/2:g}%) : Rs.{half:,.2f}")
    print(f"Invoice Tot: Rs.{total:,.2f}")

# Example: Rs.11,800 GST-inclusive intra-state invoice at 18%
gst_split(11800, rate_pct=18, inclusive=True, interstate=False)
```

**Sample Output:**

```text
Base Value : Rs.10,000.00
CGST (9%) : Rs.900.00
SGST (9%) : Rs.900.00
Invoice Tot: Rs.11,800.00
```
