# Asgaya: A Bitcoin Cash Adoption Engine
**📖 Unfamiliar terms?** See the [glossary](../glossary.md) for definitions.

**Send €100 to Venezuela for under €1 instead of €5.**
No company. No custody. No KYC. Just five components working together.

---

## Mission: Make Ourselves Unnecessary

Asgaya is a cheap, user‑friendly fiat on/off‑ramp for people and businesses
underserved by both banks (5‑8% remittance fees) and crypto exchanges (complex
UX, KYC, unavailable in many countries).

But the real goal is **Bitcoin Cash merchant adoption**. Every remittance creates
demand for BCH‑accepting merchants, rewards them with a 0.5% spread plus product 
margin (~30% on the sale of products and services during the cash-out), and offers 
an escape hatch from hyperinflation. When merchants accept BCH directly, Asgaya 
becomes unnecessary. **Success means we disappear.**

---

## The Five Gears

| Gear | What it does |
|------|--------------|
| ⚙️ **Wallet** | Where users hold BCH and establish identity (payment alias + same-key Nostr identity replace phone numbers; no on-chain registration) |
| ⚙️ **Bulletin Board** | Where buyers and sellers find each other (permissionless listings — anyone can read) |
| ⚙️ **Nostr** | How they coordinate payment details (encrypted P2P messaging) |
| ⚙️ **Notification Bot** | How it runs automatically (the killer feature — set and forget) |
| ⚙️ **Stability Layer** | How merchants protect against volatility — **HAu** (gold-linked) is a conditional **Phase 0+** pilot; **H€** and other H-tokens are **Phase 1+** *(design only, not built)* |

---

## A Complete Transaction (€100 Spain → Venezuela)

1. **Wallet:** María opens her wallet, picks Elena’s contact (payment alias, e.g. `Elena gold canyon`) — her address, alias and same-key `npub` are in the contact.
2. **Covenant:** María creates a covenant (smart contract) specifying the terms.
3. **Bulletin Board:** The app queries the bulletin board (Nostr listings) and finds a seller accepting Bizum.
4. **Nostr:** María selects a seller and receives the payment instructions.
5. **Notification Bot:** The seller’s bot detects María’s Bizum payment and funds the covenant.
6. **Recipient:** Elena gets a notification and can claim BCH to her wallet or cash it out at a local merchant.

**Cost:** ~1% total (0.5% seller + 0.5% merchant — set by the counterparties; Phase-0 bootstrap) vs 5% (€5) via Western Union.  
**Time:** 5 minutes–4 hours vs 1–2 days.  
**Trust:** The seller never locks BCH until paid. The sender has legal recourse if the seller ghosts.

---

## There Are Only Buyers and Sellers

| Role | What They Really Are |
|------|---------------------|
| Sender (María) | BCH buyer (buys from seller to send) |
| Recipient (Elena) | BCH seller (sells to merchant for cash) |
| Merchant | BCH buyer (buys from recipient) |
| Trader | Both (buys and sells for arbitrage) |

**The entire system is a bulletin board where buyers and sellers discover each other
and execute trades via covenants.** *(On the **board** itself the SELLER/BUYER label is **internal** — every poster is a **seller of an asset**; here we're describing protocol **roles**.)*

---

## Why It Works

**Payment‑First Covenants.** The seller’s bank notification acts as a notary; BCH moves
only after payment is confirmed. Fraud is criminal, and personal payment information
is traceable.

**Volatility Buffer.** Seller locks 107% (€107 for €100 trade). The 7% buffer absorbs
typical daily swings. Unused buffer returns to the seller. Post-Phase 0, this evolves
to a dynamic buffer that scales with 30-day downside volatility (see RS074).

**Permissionless Bulletin Board.** Listings are signed **Nostr** events (NIP‑99). No central server to shut down. Anyone can read, anyone can post. *(Each merchant's identity anchor is live on-chain; listing discovery is Nostr.)*

**Notification Bot.** Once the seller posts a listing, the bot watches the blockchain
and bank notifications. No manual intervention needed — scale without effort.

---

## The Merchant Problem: Post‑Cashout Volatility

> **HAu (gold-linked) is a conditional Phase 0+ pilot; H€ and other H-tokens are Phase 1+.** Phase 0 is BCH-only. Design only, not built; legal review and technical gates pending.

**After Elena cashes out at a merchant, that merchant holds BCH.** Merchant conversations show they sell BCH immediately and are sceptical of crypto. If Asgaya offers nothing, external stablecoins fill the gap on the bulletin board, while fiat P2P listings (Pago Móvil in Bs, Pix in BRL) and goods exchange are likely the first practical alternatives.

**HAu** is the narrow non-fiat answer: a gold-linked token minted only when a merchant cashes out a remittance covenant. It gives merchants a savings alternative without opening the full fiat-stablecoin surface. See the [Stability Layer](stability-layer/README.md) for the phases, gates and open questions.

## Why Bitcoin Cash?

Low fees (~€0.002/tx), fast settlement, native covenant support (CashTokens),
and a permissionless, global settlement layer. We chose BCH because it earned our
respect.

---

## Status: Phase 0 (Pre‑Launch)

**Launch corridor:** Spain → Venezuela (EUR → VES) — Phase 0 pre-launch (testnet validation ongoing).  
**Current:** Documentation complete for the live gears; Phase 0 is BCH-only. HAu is a conditional Phase 0+ pilot; H€ and other H-tokens are Phase 1+.  
**Validating:** Does the 7% buffer hold and is the abort risk clearly understood? Will a merchant publish an organic ad (Phase-0 end trigger)? Will merchants choose fiat, goods or HAu?

---

**Authors:** Suso + Claude Sonnet 4.5 (Coordination) + TightDS (DeepSeek)  
**Updated:** 2026-12-27

---

## Navigation

**[🏠 Home](../index.md)** | **[📖 Glossary](../glossary.md)**

**In this section:**
- [Wallet](wallet/README.md) - Your BCH, your identity
- [Bulletin Board](bulletin-board/README.md) - Discover buyers and sellers
- [Nostr Coordination](nostr-coordination/README.md) - Private payment coordination
- [Notification Bot](notification-bot/README.md) - Automation engine
- [Stability Layer](stability-layer/README.md) - HAu (Phase 0+ pilot) / H€ (Phase 1+) volatility protection
- [How They Interact](how-they-interact.md) - The complete picture
- [Fund-Request Lifecycle](fund-request-lifecycle.md) - How a covenant gets funded (and how it ends)

**Related sections:** [Implementation](../implementation/README.md) · [User Journeys](../user-journeys/README.md) · [Why This Design?](../why-this-design/README.md) · [Unknowns](../unknowns/README.md)
