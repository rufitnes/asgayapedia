# Asgayapedia

> Bitcoin Cash remittances with <1% fees as a target, no KYC, self-custody

**Send €100 to Venezuela for €1 instead of €5. No company. No custody. No KYC.**

> **You have read the README — the why.** This page is the map: **the thesis in one line, the five gears, the fees, the status, and the paths into the docs.**
>
> **The thesis: remittances put BCH in customers' pockets; the universal gateway turns merchants into ambassadors; B2B wholesale keeps the money circulating.** The full argument and the tripod are in the [repository README](https://github.com/rufitnes/asgayapedia/blob/main/README.md).

---

## What is Asgaya?

Asgaya is the **testbed** for that thesis: a **Bitcoin Cash wallet** and a peer-to-peer network, designed to make sending value simple and affordable—with <1% fees as a target, no KYC, and full self-custody.

**The mission:** Promote merchant Bitcoin Cash adoption by turning every remittance into an opportunity for circular economy growth.

**How it works:** A peer-to-peer network connects senders with BCH sellers and merchants, using covenant smart contracts and a decentralized discovery board—**Mercar Asgaya**—without any central server or custodian.

**The insight:** Every remittance creates a new BCH merchant. Use the $44.5 billion annually lost to fees to build circular economy infrastructure where it's needed most.

**When merchants accept BCH directly, Asgaya becomes unnecessary. Success means we disappear.**

---

## The Five Gears

| Gear | What it does | Documentation |
|------|--------------|---------------|
| **⚙️ Wallet** | Hold BCH + identity: a **payment alias** (name + two words from the address) and a **same-key Nostr** `npub` — no on-chain registration | [the-mechanism/wallet](the-mechanism/wallet/README.md) |
| **⚙️ Mercar Asgaya** | The discovery board: buyers and sellers find each other (signed Nostr listings; on-chain anchor, live) | [the-mechanism/bulletin-board](the-mechanism/bulletin-board/README.md) |
| **⚙️ Nostr** | Coordinate payment details privately + blacklist warnings | [the-mechanism/nostr-coordination](the-mechanism/nostr-coordination/README.md) |
| **⚙️ Notification Bot** | Automate everything (passive income, 24/7 operation) | [the-mechanism/notification-bot](the-mechanism/notification-bot/README.md) |
| **⚙️ Stability Layer** | Protect from volatility: **HAu** (gold-linked) conditional **Phase 0+** pilot; **H€** **Phase 1+** *(design only, not built)* | [the-mechanism/stability-layer](the-mechanism/stability-layer/README.md) |

**How they work together:** [the-mechanism/how-they-interact.md](the-mechanism/how-they-interact.md). The **covenant** is the payment engine that connects them: the five spending paths, the oracle and the outputs — see [implementation/covenants/](implementation/covenants/).

---

## Documentation Structure

### 📱 Implementation
Technical specifications for building Asgaya clients:
- [implementation/](implementation/README.md) - Android app reference implementation and technical details
- [roadmap.md](roadmap.md) - The plan — each phase's focus and the milestones that unlock the next

### 🔧 The Mechanism
How Asgaya actually works:
- [the-mechanism/](the-mechanism/README.md) - The 5 gears and how they interact

### 👥 User Journeys
Experience from different perspectives:
- [user-journeys/remittance/](user-journeys/remittance/README.md) - Sender and recipient flows
- [user-journeys/merchant/](user-journeys/merchant/README.md) - Merchant perspective
- [user-journeys/trader/](user-journeys/trader/README.md) - Professional liquidity provider
- [user-journeys/customer/](user-journeys/customer/README.md) - Direct BCH payments

### 🎯 Why This Design?
Design rationale:
- [why-this-design/constraints/](why-this-design/constraints/README.md) - Design constraints
- [why-this-design/fraud-protection.md](why-this-design/fraud-protection.md) - How we prevent fraud

### ❓ Unknowns
Structured investigation briefs (research entry point):
- [unknowns/](unknowns/README.md) - Open research questions by category

### 📚 Research
Formal research sessions and summaries:
- [research/](research/README.md) - Formal research sessions and findings
- [research/summaries/](research/summaries/README.md) - Research summaries

### 📖 Reference
- [glossary.md](glossary.md) - Complete terminology reference
- [risks-and-disclaimers.md](risks-and-disclaimers.md) - Important disclaimers

---

## Quick Start

**Choose your path:**

### I'm new to Asgaya
→ Read the [repository README](https://github.com/rufitnes/asgayapedia/blob/main/README.md), then this map, then [the-mechanism/bulletin-board](the-mechanism/bulletin-board/README.md) (Mercar), [implementation/covenants/](implementation/covenants/) and the board.

### I'm sending money to family
→ Read [user-journeys/remittance/sender/](user-journeys/remittance/sender/README.md)

### I'm receiving money from family
→ Read [user-journeys/remittance/recipient/](user-journeys/remittance/recipient/README.md)

### I'm a merchant wanting to provide cash-out
→ Read [user-journeys/merchant/](user-journeys/merchant/README.md)

### I'm a developer building a client
→ Read [implementation/](implementation/README.md)

### I'm a researcher investigating the design
→ Read [why-this-design/](why-this-design/README.md) and [unknowns/](unknowns/README.md)

---

## Core Principles

**1. Permissionless by Design**  
Anyone can participate without KYC, using minimal hardware and knowledge. No custody, no intermediation, no gatekeepers.

**2. Cheaper Than Legacy (<1% fees)**  
Beat 6.49% average remittance costs through market-rate exchanges and decentralized covenant-based settlement.

**3. Promote Adoption First**  
Every transaction must create economic incentives for participants to join and grow the network. Merchants earn a small spread and BCH sellers a small fee (a Phase-0 bootstrap default of ~0.5 % each); in the conditional **Phase 0+** pilot merchants could hold **HAu** (gold-linked) to hedge volatility; **H€** is **Phase 1+** *(design only, not built)*.

---

## Fee Structure

**Typical total cost: ~1 % of the transfer amount** *(a Phase-0 bootstrap default — the poster sets its own fee)*

On a €100 transfer (at the default):
- Sender pays: €100.50 (includes ~0.5 % seller fee)
- Recipient receives: €99.50 cash (merchant keeps ~0.5 % spread)
- **Total cost: ~€1 (1%) vs €5-€6.50 (5-6.5%) via traditional remittances**

**Zero custody:** No company holds your funds at any point. BCH covenants enforce settlement automatically.

---

## Technology Stack

Asgaya builds on proven open standards and Bitcoin Cash innovations:

- **Payment alias + same-key Nostr identity** — a display name plus two payment words derived from the BCH address, and a Nostr `npub` that is the x-coordinate of the BCH key; a signed kind-`30078` identity event (no on-chain registration)
- **[CashScript](https://cashscript.org/)** — Covenant (smart-contract) language for automated settlement
- **[CashTokens](https://cashtokens.org/)** — On-chain tokens (e.g. HAu — conditional Phase 0+ pilot; H€ — Phase 1+; *design only*)
- **[AnyHedge](https://anyhedge.com/)** — Volatility protection via hedge contracts
- **[Nostr](https://nostr.com/)** — Decentralized coordination: encrypted (NIP-17) messages between participants, with no company server
- **[Electrum/Fulcrum](https://github.com/cculianu/Fulcrum)** — SPV infrastructure for mobile wallets

---

## Status

Asgaya is at **Phase 0**: the discovery board and the direct sale are live on Bitcoin Cash **mainnet**; the covenant remittance is validated on **testnet3** with real devices and remains research. The sender-first app is shipped (testnet3); the next focus is a small pilot with real users.

**Working today**
- **The board and the app on mainnet** — the web board (Mercar Asgaya), the per-merchant identity anchor, the private payment chat and a direct fiat → BCH settlement are live; the first sale (€5 by Bizum → 0.02759381 BCH) is recorded on the [flow page](https://mercar.asgaya.org/flow.html).
- **Identity** — a **payment alias** (display name + two payment words derived from the address) and a **same-key Nostr** `npub` (x-coordinate of the BCH key), published with a signed identity event (kind 30078); no on-chain registration.
- **Sender-first remittance app (AsgayaHusk, testnet3)** — single send flow, contacts (share/QR, notification prefill), BIP39 recovery phrase (12–24 words, BIP44 `m/44'/145'/0'/0/0`). A sender funds an on-chain covenant, the recipient claims it, and settlement is automatic. No company ever holds the funds.
- **Merchant cash-out** *(testnet research)* — a recipient can sell BCH to a merchant and receive fiat (in person or via a payment method).
- **Coordination over Nostr** — encrypted, serverless messages replace the earlier copy-paste/manual steps, with offline QR as a fallback.
- **Bulletin board** — sellers and buyers publish signed listings (NIP-99) that clients cache and filter; the per-merchant identity anchor is verified on-chain. Listing discovery stays on Nostr (on-chain enumeration is not supported by our Fulcrum).

**Next**
- **A small pilot with real users** — the next focus. **HAu** is a conditional **Phase 0+** pilot (gates pending); **H€** is Phase 1+.
- **Covenant v2.7.1** — atomic single-input spends with exact-output checks; `abort` also opens when the input cannot cover the face at the current price. Built and offline-tested (6/6) and exercised end-to-end on testnet3; the formal on-chain attack matrix is pending. **Automatic abort** (only when recovery is impossible, i.e. the collateral can no longer cover the face; manual abort stays available from a ≥6.5 % drop) is a Phase 0 requirement, still pending.

*This page describes what has been built. Older design notes and research are kept for transparency; where they differ, this page reflects the current state.*

---

## Contributing

**Documentation:** This is a living document. Feedback welcome via GitHub issues.

**Research:** See [unknowns/](unknowns/README.md) for structured investigation briefs - no permission needed to turn unknowns into knowns.

**Implementation:** The reference implementation is published under MIT in [`code/`](../code/README.md); contributions are welcome.

---

## Important

⚠️ **Asgaya is an early-stage, experimental protocol.** By exploring this documentation or participating in any capacity, you accept full responsibility for understanding and complying with laws in your jurisdiction.

**[Read full risks and disclaimers →](risks-and-disclaimers.md)**

---

*Asgaya: Building permissionless financial access, one remittance at a time.* 🚀

**Documentation served raw via GitHub Pages - optimized for both human readers and AI systems.**
