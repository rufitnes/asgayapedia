# The 7% Volatility Buffer: Value-Guaranteed Delivery

**The Constraint:** Capital efficiency vs risk coverage

**The Real Question:** How do we fix the **value** delivered — without fixing the BCH price up front?

> **What the buffer enables is value-guaranteed delivery.** By **deferring price discovery** to when the recipient claims (or the covenant expires or refunds), the fiat value is guaranteed while the BCH price is settled later. Money **velocity** comes from **payment-first** ([constraint 1](./asgaya-remittances-inefficient-by-design.md)); the two are intimately related.

---

## What Constrains Us

Three forces limit remittance design:

1. **BCH price instability** - 7% daily swings aren't unheard of
2. **Human behavior** - Remittances concentrate on paydays (temporal spikes)
3. **Time zones** - Spain-Venezuela 6-hour difference (manageable with coordination)

BCH volatility is the price we pay for censorship resistance and zero intermediaries.

---

## The Decision: 7% Buffer (Not 5% or 10%)

**What it does:**

1. Seller locks BCH into covenant: **€100 face value + €7 buffer** (€107 total)
2. If the drop stays within the buffer during the claim window → the covenant settles normally
3. If the drop consumes the buffer → the covenant aborts, returns the BCH to the sender, seller keeps fiat

**Why not 5%?** More aborts during volatility spikes → system fails when needed most  
**Why not 10%?** 10% locked = less capacity → fewer participants

**The comparison:**

| Buffer | Success Rate (4h) | Capital Efficiency | Payday Stress | Result |
|--------|-------------------|-------------------|---------------|--------|
| 5% | Lower | High | Fails under stress | Sellers avoid peaks |
| 7% | 99.45% (RS062) | Balanced | Holds | Fast recycling + adequate protection |
| 10% | Higher | Low (10% always locked) | Starves capacity | Fewer participants |

**Note on 8-hour windows:** RS062 tested 4-hour windows (0.55% abort) and 24-hour windows (2.30% abort). 8-hour windows likely fall between: ~0.8-1.2% abort rate. Longer windows = more volatility exposure. Phase 0 measures actual rate.

---

## Money Velocity: A Consequence of Payment-First

**This section is about capacity — but the enabler is payment-first, not the buffer** ([constraint 1](./asgaya-remittances-inefficient-by-design.md)). The buffer's own job is **value-guaranteed delivery** (below).

### The Math: How €5K Moves €450K

10 sellers × €500 capital = €5,000 total. 8-hour claim window = 3 cycles/day.  
€5K × 3 = €15K daily capacity. × 30 days = **€450K monthly. 90x leverage.**

**Payment-first enables this:** Seller receives fiat before funding, locks €107 BCH (€100 face + €7 buffer), recipient claims within 8 hours. Merchant gets €100 of BCH; €7 buffer returns to seller. Seller recycles €100 fiat → next transaction. Minutes between payment and funding; hours until claim (median 2-4h). Buffer rarely consumed (99.45% success). Failed transactions return capital quickly.

**Without payment-first — and the fast recycling it enables — this math doesn't work.** The buffer protects each transaction while the capital recycles.

**Note:** If median claim time is shorter (2-4 hours as Phase 0 hypothesizes), cycles increase to 4-6 per day, improving capacity to €600K-€900K monthly. The 8-hour window is conservative.

---

## The Payday Problem: Temporal Concentration

**From RS039:** Remittances aren't evenly distributed. They spike on paydays.

### The Pattern

**Spanish salary cycle:**
- Payday: 25th-5th of month
- Remittance surge: First weekend after payday (1st-7th)
- Mid-month: Lower activity
- Late month: Minimal (waiting for payday)

**Annual bonuses:**
- Spain pays 14 months/year (July and December extra)
- December: +10% holiday surge
- **December payday weekend = 2x normal volume**

### The Stress Test

**€500K monthly volume distribution:**

| Period | Volume | Days | Daily Avg |
|--------|--------|------|-----------|
| Week 1 (payday) | €300K | 7 | €43K |
| Week 2-4 | €200K | 23 | €9K |

**First weekend concentration:**
- Saturday-Sunday: €100K
- 10 sellers = €10K each
- €10K / €500 per transaction = 20 transactions
- 20 transactions / 12 hours = **1.7 transactions/hour per seller**

**This tests the limit.** Each seller processes one transaction every 35 minutes during peak. 7% buffer holds: fast recycling handles 1.7 tx/hour sustained without breaking.

---

## The Remarkable Part: Conquering BCH Volatility (Phase 2+)

**At €500K monthly volume (Phase 2+ scale), something extraordinary happens.**

**We become the weekend market:** Weekend BCH volume is €250K/day (50% of weekday, 50-70% thinner orderbook). Asgaya payday weekend = €100K Saturday-Sunday = **40% of weekend market**. December payday weekend (normal + bonus + holiday surge) = €330K, with €150K Saturday alone = **60% of weekend volume**. We don't just survive BCH volatility. We start to control it.

**Foreknowledge arbitrage (Phase 1+ strategy):** At scale, we predict our own transaction volume (payday patterns repeat monthly). Sellers pre-buy €100K BCH Friday (high liquidity, better price), use reserves Saturday (no market impact), replenish Monday (post-spike, better price). This is inventory management, not manipulation—Amazon pre-positions stock before Prime Day, airlines hedge fuel before peak travel, Asgaya sellers pre-position BCH before payday.

**The dual benefit:**
1. **Sellers profit** - Buy low liquidity, sell high demand, replenish low
2. **BCH stabilizes** - No weekend demand shock, smooth price action

**Payment-first enables this:** Fast capital recycling allows sellers to accumulate reserves during low-demand periods and deploy during peaks without breaking.

---

## Phase 0 Validation: What We're Testing

| Area | Question | Hypothesis |
|------|----------|------------|
| **Capital Efficiency** | Median claim time? | 2-4 hours, not 8 |
| | Cycles/day per seller? | 3-4x |
| | €500 capital supports €45K/month? | Yes |
| **Payday Concentration** | Abort rate spike during surges? | No, 7% holds |
| | Sellers run out of capital? | Occasionally, self-corrects |
| | % sellers accumulate vs profit? | Unknown |
| **Buffer Adequacy** | 7% breach rate in production? | ~0.8-1.2% (8h window) |
| | Aborts due to price vs expiry? | Unknown |
| **Market Impact** | Volume to move BCH prices? | ~€100K |
| | Sellers adopt arbitrage? | Unknown, but incentivized |
| | Asgaya stabilizes or amplifies? | Stabilizes via smoothing |

**Success criteria:** Abort rate <1%. Capital recycling >2.5 cycles/day. Payday surge handled without liquidity crisis. Sellers report profitability beyond base fees.

---

## Why 7%? Honest Answer

**It's an educated guess, not science.**

**What we know:**
- RS062 back-test: 7% covers 99.45% of 4-hour windows over 12 months
- BCH volatility declining: 2021 (±50%) → 2024 (±20%) → 2026 (±15%)
- Historical daily swings: 7% is possible but uncommon

**What we don't know:**
- Will production behavior match back-test? (Senders may claim faster when real money)
- Will payday concentration create correlated volatility? (High demand → price spike)
- Will 8-hour windows improve or degrade performance vs 4-hour? (Longer exposure to volatility)

**Note on price spikes:** A price *spike* does **not** cause an abort — abort only triggers on a drop past the buffer. If the price rises, the covenant settles normally and the **funder gets a larger buffer back** (less BCH is needed to cover the fiat payment, so more remains as buffer). Spikes are friendly to the funder; only sustained drops are the risk. The payday concern is therefore about *downward* pressure, not spikes.

**The bet:**
- 7% feels appropriate given RS062 data
- If wrong, we adjust during Phase 0 (5% if too conservative, 10% if insufficient)
- The cost of being wrong: Some aborted transactions, not system failure

Back-testing can't predict human behavior under real incentives. Payday concentration needs live data. Seller recycling behavior is unknown (accumulate vs profit-take).

**Phase 0 validates the guess. Then we know.**

---

## Phase 1: Dynamic Buffer Evolution

**Phase 0 uses fixed 7% buffer to establish baseline.**

**Phase 1+ implements dynamic buffer based on recent volatility** ([RS074: Dynamic Volatility Buffer](../../research/RS074_dynamic_volatility_buffer.md))

### The Concept

As BCH stabilizes through real-world use, the buffer can shrink:

```
buffer = max(
  7% × (downside_volatility_30d / historical_avg_volatility),
  2%  // minimum safety margin
)
```

**Example scenarios:**

| Market Condition | Downside Vol | Buffer | Capital Locked (€100 tx) |
|------------------|--------------|--------|-------------------------|
| High volatility (Phase 0 start) | 5% | 7% | €107 |
| Medium volatility (Year 1) | 3% | 4.2% | €104.20 |
| Low volatility (Year 2+) | 1.5% | 2% (floor) | €102 |

**Why this matters:**
- ✅ **Capital efficiency improves** as BCH stabilizes (30-50% less locked)
- ✅ **Sellers benefit** from adoption success (higher throughput)
- ✅ **Measurable success** (buffer reduction = proof of BCH stabilization)
- ✅ **Self-regulating** (no governance needed)

**Why downside volatility?** Sellers don't care when price goes up—they only risk money on downward moves. Measuring only downside volatility (not total volatility) makes buffers 30-40% more capital efficient.

**Dynamic warning threshold:** Warning also scales with buffer (buffer × 0.43) to maintain constant safety margin and reduce false alarms.

**Phase 0 validates the 7% baseline. Phase 1 makes it adaptive.**

---

## The Real Constraint

**The buffer isn't about moving volume — it's about guaranteeing value.** Capacity (money velocity) comes from payment-first; the buffer is what makes **deferred settlement** safe.

By **deferring price discovery** — to the recipient's `claim()` (at some point in the future), to `expiry()` (~8 hours), or to `refund()` — Asgaya guarantees the **fiat value** without fixing the BCH price up front:

- the funder (the BCH seller) has **already been paid**;
- when the covenant UTXO is split, the funder gets back **whatever is left of the buffer**;
- the 7% is what makes funding that deferred settlement safe — the price risk sits in the buffer, not in the delivered value.

**Without the buffer:** a price drop between funding and claim would leave the delivered value short — the value guarantee would break.

**With the 7% buffer:** value-guaranteed delivery holds through ordinary volatility, and the residual buffer returns to the funder.

**The constraint we're optimizing:** not "how do we move the most volume?" (payment-first's job) but "how large must the buffer be to guarantee value while keeping capital free?"

**7% is the answer. Probably.**

---

## Related Documents

- [RS074: Dynamic Volatility Buffer](../../research/RS074_dynamic_volatility_buffer.md) (Phase 1+ evolution: adaptive buffer based on downside volatility)
- [RS062: Seller Profitability Simulation](../../research/summaries/RS062-seller-profitability-summary.md) (99.45% success rate, 4-hour windows)
- [RS039: Temporal Market Impact](../../research/summaries/RS039-temporal-market-impact-summary.md) (payday concentration analysis)
- [Stability Layer: HAu (conditional Phase 0+ pilot) / H€ (Phase 1+)](../../the-mechanism/stability-layer/README.md) (design; abort protection deferred)
- [Requirements: Price Stability](../requirements/README.md#3-price-stability)

---

**Status:** Phase 0 Validation (Phase 1 dynamic buffer designed)  
**Last Updated:** 2026-07-13  
**Confidence:** Medium (strong back-test data, unproven in production, sensitive to human behavior)
---

## Navigation

**[🏠 Home](../../index.md)** | **[↑ Constraints](README.md)** | **[📖 Glossary](../../glossary.md)**
