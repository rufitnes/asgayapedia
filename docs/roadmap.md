# Asgaya Roadmap

**What this is:** the plan — each phase's **focus**, and the **milestones that unlock the next capabilities**.
**What works today:** see the [implementation README](implementation/README.md) and the [home page](index.md).

---

## Phases at a glance

| Phase | Focus | Gate to move on |
|-------|-------|-----------------|
| **Phase 0** — the **MVP** | The board and the direct sale on mainnet; the covenant remittance on testnet3 (research); the sender-first app; a small trusted pilot | A merchant publishes organically (Phase-0 end trigger) |
| **Phase 0+** | Conditional **HAu** pilot (gold-linked; merchant cash-outs from remittance covenants) | All gates pass: legal, AnyHedge/CashTokens, BCH/XAU oracle, small pool, verifiable mint restriction, demand |
| **Phase 1** | Post-MVP work, **driven by what we observe** in Phase 0 (incl. **H€** and other H-tokens) | Demonstrated user behaviour / demand |
| **Phase 1+** | Larger enhancements and geographic expansion | Adoption |

The board and the direct sale run on **mainnet**; the covenant remittance and the sender-first app run on **testnet3**.

---

## Phase 0 — the MVP (current focus)

**North star:** the full **sender → seller → covenant → recipient → merchant** loop, in person (cash) and over **Bizum**, with the **customer flow** (a merchant accepting BCH) treated as a first-class path.

**Live on mainnet:** the board (Mercar Asgaya) and the direct sale. The covenant-remittance milestones below are **testnet3** research.

**The plan — milestones, each unlocking the next:**

| # | Milestone | Status | Unlocks |
|---|-----------|--------|---------|
| 1 | **In-person on-ramp** — the sender sets terms; the seller funds the covenant on "cash received" | ✅ Proven (4 devices) | The basic loop |
| 2 | **Cash-out** — the merchant cashes the recipient out (merchant-first) | ✅ On-chain | The off-ramp |
| 3 | **Discovery & coordination** — bulletin board (Nostr listings) + Nostr DMs (NIP-17) | ✅ Working | Finding a seller/merchant without a central server |
| 4 | **Payment alias + same-key identity** — display name + two payment words derived from the address; same-key Nostr `npub`; signed identity event (kind `30078`); a short `Name#NNNN` bank reference | ✅ Shipped (testnet3) | Identity without on-chain registration → the bank reference the **banking rails** match on → **Bizum auto-funding** |
| 5 | **Bizum auto-funding** — the seller's app reads the bank notification and funds the covenant automatically | 📅 Planned | Removes the manual step → the **merchant/seller client** (Phase 1) |
| 6 | **The customer flow** — a merchant accepts BCH directly (same covenant; merchant `claim()` before releasing goods) | 🎯 Target | A merchant that anyone can pay in BCH |

**Core infrastructure (done):** covenant **v2.7.1** (five spend paths; atomic single-input spends + the abort escape); the **hybrid app** (native network + WebView compute); the **oracle** (own, signed 16-byte price + time, MTP fallback).

**What "MVP confidence" means:** the loop runs end-to-end, the seller is paid only after the fiat lands, the recipient can always claim (or the funder recovers the buffer), and it survives real devices and real networks.

---

## Phase 0+ — opportunistic wins and the conditional HAu pilot

**Conditional HAu pilot** (gold-linked; only at merchant cash-outs from remittance covenants): starts when a merchant publishes their ad **organically** *and* all gates pass — legal review, AnyHedge/CashTokens, BCH/XAU oracle, small controlled pool, verifiable mint restriction, merchant demand. **Design only, not built.**

Cheap wins to add *while* Phase 0 runs — not gating anything:

- **Seller device-health monitoring**
- **Covenant state tracking** in the client
- **Market-price subscription** in the UI
- **Electrum redundancy** (multiple servers)
- **Automatic abort** (a Phase 0 requirement, still pending) — only when recovery is impossible (collateral can no longer cover the face); manual abort from ≥ 6.5 % stays available
- **Formal on-chain matrix** (attack rejected) + recipient-builder verification

---

## Phase 1 — post-MVP (driven by observed behaviour)

What Phase 0 shows us it needs next:

- **A merchant/seller-focused client** — auto-fund and auto-claim → closes the refund window and makes the passive side truly passive.
- **H€ and other H-tokens** (Phase 1+) — after the Phase 0+ HAu pilot and demand validation; the beta launches **BCH-only**.
- **Reputation + seller ranking** (derived from settlement history) — trust for sellers the user doesn't know.
- **Passive-mode bot automation** — 24/7 liquidity without manual action.
- **0-conf acceptance hardening**, multi-covenant batching, moving the remaining covenant work out of the WebView, and our **own Nostr relay** if the public ones prove unreliable.

---

## Phase 1+ — future / expansion

- **Offline-first** (queue, cache, sync for unreliable connectivity).
- **Geographic expansion** — the Spain → Venezuela corridor first, then other methods and regions (PagoMóvil, M-Pesa).
- **iOS / web clients.**
- **Formal protocol specifications.**
- **N-of-M oracle support** in the covenant (multiple distinct price sources).

---

## The plan's logic

The milestones are **gated, not parallel**: the **payment alias + bank reference** unblock the **banking rails**; the rails unblock **Bizum auto-funding**; auto-funding plus the **merchant claim** unblock the **merchant client**. Quiet dependencies matter elsewhere too — the **stability layer** waits for the Phase 0+ gates and demand, and everything larger waits on **adoption**. That is why the phases are ordered this way.

---

## Status legend

✅ Done / proven · 🎯 Next target · 📅 Planned milestone · 🔵 Opportunistic (Phase 0+) · 🟢 Future (Phase 1+)

**Last updated:** 2026-12-27
