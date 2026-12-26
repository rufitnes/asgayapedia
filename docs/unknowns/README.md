# Unknowns Directory — Structured Ignorance, Permissionless Investigation

**📖 Unfamiliar terms?** See the [glossary](../glossary.md) for definitions.

**What this is:** A collection of things we don't yet know about Asgaya's economic, behavioral, technical, and market viability—each with a clear investigation plan, success criteria, and contributor guidance.

**Why it exists:** Phase 0 validation requires answering critical unknowns before launch. This directory explains *how* to investigate each unknown and invites anyone to contribute.

**How to contribute:** Pick an unknown, follow the investigation method, document your findings, submit via GitHub issue/PR or email to rufitnes@proton.me. No permission needed—this is permissionless contribution in action.

---

## Philosophy: We've Structured Our Ignorance

**Most projects hide their unknowns.** They bury assumptions in decision documents, present hypotheses as facts, or wait until launch to discover what's wrong.

**Asgaya documents its ignorance explicitly.** Each unknown in this directory:
- States clearly what we don't know
- Explains why it matters
- Provides a method to investigate it
- Defines what "answered" looks like
- Invites contributors to help

**This is not a weakness—it's a strength.** Projects that pretend to have all the answers don't get better. Projects that document their gaps invite improvement.

---

## Directory Structure

### 📊 Economic Unknowns
Parameters that determine protocol viability:
- [Volatility Buffer Rate](economic/volatility-buffer-rate.md) — Is 7% sufficient?
- [Seller Fee Sufficiency](economic/seller-fee-sufficiency.md) — Is 0.5% enough?
- [Merchant Spread Sufficiency](economic/merchant-spread-sufficiency.md) — Is 0.5% enough?
- [Remittance Fee Levels](economic/remittance-fee-levels.md) — Free-market fees; can they go sub-1 % / 0 / negative? (bootstrap)
- [Fiat Chargeback Risk](economic/fiat-chargeback-risk.md) — How often do Bizum payments reverse?

- [7% Drop Trigger Frequency](economic/7-percent-drop-frequency.md) — How often does the market move enough to abort?
- [Bull Pool Capital Sufficiency](economic/bull-pool-capital.md) — Is there enough long-side capital?
- [Contract Period Duration](economic/contract-period-duration.md) — How long should a remittance covenant live?
- [Overcollateralization Rate](economic/overcollateralization-rate.md) — Is the 107% buffer enough?
- [Variable Buffer Rate](variable-buffer-rate.md) — Should the buffer change by hour/volatility?

### 🧠 Behavioral Unknowns
Human behavior that affects protocol operation:
- [Claim Timing](behavioral/claim-timing.md) — How fast do recipients claim remittances?
- [Merchant BCH Preference](behavioral/merchant-bch-preference.md) — Hold or convert?
- [Cash Float Management](behavioral/cash-float-management.md) — How do merchants manage cash inventory?
- [Seller Buy-the-Dip](behavioral/seller-buy-the-dip.md) — Do sellers accumulate BCH after covenant aborts?
- [Merchant Asset Preference](behavioral/merchant-asset-preference.md) — Do merchants prefer BCH or stable assets?
- [Sender H€ Opt-In](behavioral/sender-he-optin.md) — Will senders choose H-token protection on abort? (deferred; HAu Phase 0+ pilot / H€ Phase 1+)
- [Token Holding Duration](behavioral/token-holding-duration.md) — How long do users hold HAu/H€ tokens? (Phase 0+ pilot / Phase 1+)

### ⚙️ Technical Unknowns
Infrastructure assumptions that need validation:
- [Universal Bot Reliability](technical/universal-bot-reliability.md) — Bot performance on real devices
- [SMS Delivery (Venezuela)](technical/sms-delivery-venezuela.md) — Latency and reliability
- [BCH Confirmation Reliability](technical/bch-confirmation-reliability.md) — 0-conf success rate
- [DolarAPI Accuracy](technical/dolarapi-accuracy.md) — Rate feed accuracy and uptime
- [Payment Timing (per method)](technical/payment-timing-per-method.md) — Sender pay time + bank notification latency, per method (the fund-request pay-by window)

- [AnyHedge Claim Compatibility](technical/anyhedge-claim-compatibility.md) — Can the claim path use AnyHedge?
- [Auto-Renewal Reliability](technical/auto-renewal-reliability.md) — Can covenants renew themselves safely?
- [Bank Notification Parsing Validation](technical/bank-notification-parsing-validation.md) — How reliable is the real-world parser?
- [Oracle Feed Accuracy](technical/oracle-accuracy.md) — How accurate is the signed oracle?
- [Payment Info Exchange](payment-info-exchange.md) — What is the best private transport for payment details?

### 🌍 Market Unknowns
Demand and adoption signals:
- [Seller Capital Recycling](market/seller-capital-recycling.md) — Real vs. modeled throughput
- [Recipient Smartphone Access](market/recipient-smartphone-access.md) — What devices do recipients have?
- [Corridor Demand Signals](market/corridor-demand-signals.md) — Which corridors show strongest demand?

- [Bull Pool Demand](market/bull-pool-demand.md) — Who provides the long capital, and why?
- [Seller Ranking Fairness](market/seller-ranking-fairness.md) — Is the local ranking fair and unstuffable?

- [Bulletin Board Anti-Spam](bulletin-board-anti-spam.md) — How do we keep the discovery board spam-resistant?

### 🚀 Strategic Unknowns
Long-term effects and expansion strategy:
- [Adoption-Stabilization Effect](adoption-stabilization-effect.md) — Does BCH adoption reduce volatility over time?
- [Hyperinflation Holding Incentive](hyperinflation-holding-incentive.md) — Do merchants in hyperinflation economies hold BCH longer?
- [Cascade Effect](cascade-effect-stabilization.md) — Does hyperinflation-country success make stable-currency adoption easier?

---

## How to Use This Directory

### If You're a Contributor

**Pick an unknown that matches your skills:**
- Data analysis → Economic unknowns
- Surveying/interviewing → Behavioral unknowns
- Technical testing → Technical unknowns
- Market research → Market unknowns

**Follow the investigation method in the brief, document your findings, and submit:**
- GitHub issue: Link to unknown, share findings, suggest next steps
- GitHub PR: Update the unknown brief with your data
- Email: rufitnes@proton.me with subject "Unknown: [brief name]"

**No approval needed.** If your investigation is sound and your findings are documented, it's a contribution.

### If You're an AI Reviewer

**These unknowns are answerable questions:**
- Each has a clear scope
- Each has a defined method
- Each has success criteria

**If you can help investigate one:**
- Read the brief
- Follow the method (web research, data analysis, simulation)
- Document findings in your review
- Reference the specific unknown you're addressing

**This is permissionless contribution for AI assistants too.**

### If You're a Researcher

**This is a structured research program:**
- 36 distinct unknowns across 5 categories
- Each with hypothesis, method, success criteria
- All answerable within Phase 0 timeline (3-6 months)

**Academic contributions welcome:**
- Survey design for behavioral unknowns
- Statistical modeling for economic unknowns
- Infrastructure testing for technical unknowns
- Market analysis for demand unknowns

**Publication-friendly.** If your research on Asgaya unknowns leads to insights worth publishing, we encourage it (CC-BY-4.0, attribution required).

---

## Investigation Brief Template

Every unknown follows this format:

```markdown
# [Unknown Title]

**Status:** [Not Started | In Progress | Phase 0 Trial | Answered]
**Priority:** [Critical | High | Medium | Low]
**Last Updated:** YYYY-MM-DD
**Contributors Welcome:** Yes

## What We Don't Know
[Clear statement of the gap]

## Why It Matters
[What breaks if this is wrong]

## Current Hypothesis
[What we assume and why]

## Investigation Method
[Specific, actionable steps]

## Success Criterion
[How we'll know this is answered]

## Phase 0 Trial Integration
[How to measure during trials]

## Contributor Guidance
**Skills needed:** [e.g., data analysis, surveying]
**Estimated effort:** [e.g., 2-4 hours]
**How to start:** [First step]

## Related Documents
- [Links to relevant docs]
```

**Consistency makes contribution easier.** Every brief has the same structure, so once you've read one, you can navigate them all.

---

## Priority Ranking (Phase 0)

### Critical (Must Answer Before Phase 0 Launch)
1. [Claim Timing](behavioral/claim-timing.md) — Drives time-based settlement design
2. [Volatility Buffer Rate](economic/volatility-buffer-rate.md) — Core risk parameter

### High (Should Answer During Phase 0)
3. [Seller Fee Sufficiency](economic/seller-fee-sufficiency.md) — Seller retention
4. [Merchant Spread Sufficiency](economic/merchant-spread-sufficiency.md) — Merchant retention
5. [Universal Bot Reliability](technical/universal-bot-reliability.md) — Technical foundation

### Medium (Nice to Answer During Phase 0)
6. [Merchant BCH Preference](behavioral/merchant-bch-preference.md) — Liquidity design
7. [DolarAPI Accuracy](technical/dolarapi-accuracy.md) — Rate feed quality
8. [Seller Capital Recycling](market/seller-capital-recycling.md) — Seller economics
9. [Seller Buy-the-Dip](behavioral/seller-buy-the-dip.md) — Seller economics & BCH stabilization hypothesis

### Low (Can Answer in Phase 1)
10. [Fiat Chargeback Risk](economic/fiat-chargeback-risk.md) — Rare edge case
11. [SMS Delivery (Venezuela)](technical/sms-delivery-venezuela.md) — Infrastructure
12. [BCH Confirmation Reliability](technical/bch-confirmation-reliability.md) — Infrastructure
13. [Recipient Smartphone Access](market/recipient-smartphone-access.md) — Market data
14. [Cash Float Management](behavioral/cash-float-management.md) — Merchant operations
15. [Corridor Demand Signals](market/corridor-demand-signals.md) — Market expansion

**Priority drives effort allocation.** Phase 0 focuses on Critical and High unknowns first.

---

## Current Status

| Category | Unknowns |
|----------|----------|
| Economic | 9 |
| Behavioral | 7 |
| Technical | 9 |
| Market | 5 |
| Strategic | 6 |
| **Total** | **36** |

**Phase -1 progress:** [Universal Bot Reliability](technical/universal-bot-reliability.md) moved to "In Progress" after 24-hour validation testing with five Spanish banks. See [RS072](../research/RS072_notification_listener/) and [RS073](../research/RS072_notification_listener/RS073_notifyflow_decompilation.md) for details.

---

## How This Fits Into Asgaya's Development

**Phase -1 (Now):** Documentation-first, structured ignorance
- Identify unknowns
- Write investigation briefs
- Invite contributors

**Phase 0 (Trial Period):** Active investigation
- Critical unknowns answered before launch
- High unknowns measured during trials
- Medium unknowns tracked for iteration

**Phase 1 (Public Launch):** Informed decisions
- Parameters set based on data (not guesses)
- Known risks documented
- Remaining unknowns deprioritized or deferred

**The unknowns directory is a forcing function for intellectual honesty.**

---

## Related Concepts

- [Research](../research/README.md) — Formal research sessions answering unknowns
- [Why This Design?](../why-this-design/README.md) — Design rationale and constraints

---

## Meta-Note: Why This Works

**Traditional approach:**
1. Make assumptions
2. Build product
3. Launch
4. Discover what's wrong
5. Scramble to fix

**Asgaya's approach:**
1. Document assumptions as "unknowns"
2. Invite investigation (permissionless)
3. Answer critical unknowns before building
4. Build with data-informed parameters
5. Launch with known risks documented

**Documentation-first development means unknown-first validation.**

**We're not hiding our ignorance—we're weaponizing it as a contribution opportunity.**

---

**Ready to contribute?** Pick an unknown from the directory above and start investigating. No permission needed.

**Questions?** Email rufitnes@proton.me or open a GitHub issue.

**Let's turn unknowns into knowns—together.**

---

## Navigation

**[🏠 Home](../index.md)** | **[📖 Glossary](../glossary.md)**

**Related sections:** [Research](../research/README.md) · [Why This Design?](../why-this-design/README.md) · [The Mechanism](../the-mechanism/README.md)
