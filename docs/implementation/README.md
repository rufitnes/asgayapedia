# Implementation: Technical Details
**📖 Unfamiliar terms?** See the [glossary](../glossary.md) for definitions.

**Purpose:** This section contains implementation details, API documentation, and technical specifications.

> **Roadmap:** see [../roadmap.md](../roadmap.md) for what ships in each phase (MVP/Phase 0, 0+, 1, 1+).

---

## Current Status

**Phase:** Phase 0 — the board and the direct sale on mainnet; the covenant on testnet3.  
**Last Update:** December 27, 2026  
**Current milestone:** the Mercar board, the on-chain identity and a direct €5 Bizum → BCH sale on mainnet (21 Nov); the sender-first app (BIP39, contacts, payment alias/same-key identity) on testnet3; the covenant remittance is the research rail.

**Production-Proven Capabilities:**
- ✅ **Covenant v2.7.1** - 5 paths; atomic single-input spends + abort escape (offline 6/6); validated on testnet3
  - All 5 spending paths implemented (claim, merchantCashout, refund, abort, sellerRecoverBuffer)
  - Claim path proven with real devices (Aug 10, 2026)
  - Refund path tested and reliable (Aug 8, 2026)
  - Smart contract validation working (rejected incorrect claim attempt)
- ✅ **End-to-End Claim Flow** - Cross-device payment proven
  - Sender device (Moto G06) → Recipient device (Pixel 6a)
  - **Nostr** NIP-17 parameter transport (`[COVENANT_V25]` format; Telegram = fallback)
  - NotificationListener auto-parsing
  - Manual balance check + claim execution
  - On-chain verification (€5 payment + 7% buffer distribution confirmed)
- ✅ **Self-Funding Sender Flow** - Production-ready
  - Create covenant → Fund → Share parameters → Refund safety net
  - Share mechanism (Nostr NIP-17; QR offline fallback)
  - Connection management (5-second TCP cooldown, WebSocket cleanup)
- ✅ **Mercar board + direct sale (mainnet)** — signed ads, the on-chain identity, the payment chat and a direct fiat → BCH settlement; the three WizardConnect wallets (Cashonize, Paytaca, Selene).
- ✅ **Multi-Wallet Management** - Complete (sender/recipient/seller wallet matching)
- ✅ **v0.2 Hybrid Architecture** - Kotlin owns network, WebView does compute (Aug 20-21)
  - CREATE/REFUND/CLAIM/ABORT all on hybrid (build() + Kotlin broadcast)
  - CREATE ~100ms, covenant ops ~200ms, zero WebSocket connections on critical path
  - Multi-device bug (WebSocket connection accumulation) eliminated at the root
- ✅ **WebView Integration** - Compute-only (CashScript build/sign); broadcast moved to Kotlin (Aug 20)
- ✅ **Oracle** — public endpoint `https://oracle.asgaya.org/oracle/price` (signed 16-byte price + time); the app ships the oracle pubkey and verifies the signature on-chain. *Development feed — the price may be stale.*
- ✅ **Timeout & Lifecycle Handling** - `withTimeout()` + ViewModel migration (RS083); stuck "Sending..." bug resolved (Aug 17-20)
- ✅ **Merchant Cashout (Merchant-First)** - **Production-proven on-chain** (Sep 1, 2026)
  - Merchant pre-signs first (fresh oracle at counter → protects 0.5% margin)
  - Recipient verifies (8 checks) + co-signs
  - QR transport (face-to-face, offline recipient) + broadcast via Kotlin TCP
  - First on-chain transaction: `05301369c518a8be60a3453cf6b09f048cdeae1a5925755c828c4f866a69f22`
  - See [merchant-cashout-flow.md](android-app/merchant-cashout-flow.md)

**In Progress:**
- ✅ **Nostr coordination** - Encrypted DM transport (NIP-17) is now the **primary** coordination channel (Telegram = test, QR = offline fallback); implemented — see [nostr.md](android-app/nostr.md)
- ✅ **Bulletin board** — listing discovery **shipped** over **Nostr** (NIP-99 `kind:30402`); the per-merchant **identity anchor is live on mainnet**; on-chain enumeration of listings is not supported by Fulcrum, so discovery stays Nostr
- ⏳ **Multi-Covenant Batching** - Claim multiple covenants in one transaction
- ⏳ **Move covenant UTXO fetch to Kotlin** - REFUND/CLAIM/ABORT still use brief WebSocket for `contract.getUtxos()`; moving to Kotlin makes WebView 100% network-free (Phase 1 enhancement)

**Key Achievements (August 8 - September 8, 2026):**
- 🏆 **First guaranteed-value BCH transfer using native covenants between two devices** (Aug 10)
- 🏆 **v0.2 hybrid architecture** — eliminated the WebView connection bug class at the root (Aug 20-21)
- 🏆 **3-device testing milestone** — Pixel 6a + Moto G06 + 3rd device, all running AsgayaHusk v0.2 (Aug 23)
- 🏆 **First merchant cashout on-chain (manual paste)** — dual-signature co-signing proven (Aug 27)
- 🏆 **QR merchant cashout production-ready** (Aug 28)
- 🏆 **Merchant-first flow reversal + first merchant-first transaction on-chain** (Aug 31 - Sep 1)
- 🏆 **BCH seller auto-funding E2E-proven (Sep 7-8)** — sender creates unfunded covenant → seller verifies funderPubkey → confirms cash → funds (TXID `9d7d94...`) → recipient claims (TXID `731bdd2a...`)
- 🏆 **4-device E2E (Sep 8)** — sender → BCH seller → recipient → **merchant on a tablet** (QR/paste only, no Telegram on merchant). Full chain to merchant cashout working.
- 🏆 **Refund of seller-funded covenant proven (Sep 8)** — sender refunded a funder-funded covenant (TXID `b02f4fa6...`), buffer returned to seller automatically
- Covenant lifecycle complete (create → fund → claim/refund → verified on-chain)
- Critical bug discovered and fixed (seller address must match funder - documented)
- Connection management patterns discovered (TCP cooldown prevents WebSocket hangs)
- Wallet balance fixes: connect timeout for unreachable servers; stale-result guard; refresh on resume
- Complete documentation (funder principle, claim flow, version history, merchant cashout flow)

**Next Milestone:** the **sender experience in AsgayaHusk** (the lowest friction for the people who send money) → the **first pilot** (the board and the direct sale are live on mainnet; our own signed oracle is live).

---

## Overview

After understanding [The Mechanism](../the-mechanism/README.md), [User Journeys](../user-journeys/README.md), and [Why This Design](../why-this-design/README.md), you might want to:

- **Build:** Implement your own Asgaya client
- **Integrate:** Connect existing app to Asgaya protocol
- **Extend:** Add new features or payment rails
- **Debug:** Understand error codes and edge cases

This section provides the technical details you need.

---

## Key References

### [Android App](android-app/README.md)
**What:** Reference implementation of Asgaya client

Contains:
- App architecture
- Component implementations (wallet, bulletin board, nostr, notification bot)
- Code examples
- Electrum integration (blockchain queries)
- Error handling

**Read this if:** You're building or extending the Android client

---

### [Glossary](../glossary.md)
**What:** Definitions of technical terms (site-wide reference)

Contains:
- Asgaya-specific terms (Cash Account, covenant, volatility buffer, H€/HAu)
- BCH concepts (CashTokens, OP_RETURN, Nostr)
- Payment systems (Bizum, PagoMóvil, SEPA)
- Economic concepts (money velocity, capital recycling)

**Note:** Glossary is at root level (serves all documentation sections)

**Read this if:** You're confused by terminology

---

## Content Status

### ✅ Already Exists
- Android app implementation (in `/android-app/`)
- Glossary (at `/glossary.md`)

### 📝 To Be Created (Phase 1+)
- Protocol specifications (formal spec)
- Integration guides (how to add new payment rails)
- iOS/web client implementations

### 🔄 Needs Review (Phase 0)
- Android app docs - verify accuracy during trials

---

## How to Use This Section

### If You're Building
Start with [Android App](android-app/README.md) → see reference implementation and blockchain query patterns

### If You're Confused
Read [Glossary](../glossary.md) → define terms

---

## What's NOT in This Section

### Conceptual Explanations
**See:** [The Mechanism](../the-mechanism/README.md) - what components do, how they work

### Rationale
**See:** [Why This Design](../why-this-design/README.md) - why these choices were made

### User Guides
**See:** [User Journeys](../user-journeys/README.md) - step-by-step flows for end users

**This section is purely technical** - code, blockchain queries, specs, debugging.

**Phase 0 focus:** Minimalistic implementation. Less stuff to break. No optional backend services.

---

## Contributing to This Section

**We welcome contributions:**
- Code improvements (Android app)
- New client implementations (iOS, web, desktop)
- API documentation (backend services)
- Integration guides (new payment rails)

**How to contribute:**
- Fork GitHub repository
- Submit pull request with implementation
- Document new features in this section

---

## Navigation

**[🏠 Home](../index.md)** | **[📖 Glossary](../glossary.md)**

**In this section:**
- [Android App](android-app/README.md) - 7 technical components

**Related sections:** [The Mechanism](../the-mechanism/README.md) · [User Journeys](../user-journeys/README.md) · [Why This Design?](../why-this-design/README.md)
