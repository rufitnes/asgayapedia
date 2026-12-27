# Android App: Implementation Architecture

**📖 Unfamiliar terms?** See the [glossary](../../glossary.md) for definitions.

**Purpose:** Index of Asgaya client implementation docs (Android-first, platform-agnostic architecture)

**Status:** Phase 0 — the covenant is production-proven on testnet3; the board and the direct sale run on mainnet; the app's sender experience is the current focus.

---

## Overview

Asgaya implements peer-to-peer Bitcoin Cash remittances with **no backend servers**:
- **Blockchain** = database (covenants stored on-chain)
- **Electrum servers** = query layer (balance, broadcast, UTXO)
- **Nostr relays** = coordination layer (encrypted parameter exchange)
- **User's device** = execution (covenant creation, claiming, auto-funding)

**Core thesis:** Remittances are the funnel to merchants. The covenant's `merchantCashout` path enables cash pickup, making Asgaya a permissionless merchant acquisition system.

**Key principle:** Any competent developer (not blockchain expert) can build an Asgaya client from these docs.

---

## Development Philosophy

**Pragmatic approach (Jun-Aug 2026):**

1. **Study existing apps first** - Learn from working code, don't reinvent
2. **Small incremental changes** - Save strength for integration (reliability + UX)
3. **Choose our battles** - Identify blockers → decide: redesign vs restart vs defer
4. **Incremental validation** - Each milestone proves next step is possible

**Note:** This philosophy emerged from BizumParser work and WebView pivot. Future contributors (or AI in fresh context) benefit from understanding the pragmatic, incremental approach that got us to production.

---

## Phase Model (Canonical)

| Phase | Definition | Status |
|-------|------------|--------|
| **Phase 0** | MVP in development (covenant flow working, integration ongoing) | 🔴 In progress |
| **Phase 0+** | Features added *during* testing (cheap UX/reliability wins) | 🔵 Opportunistic |
| **Phase 1+** | Post-MVP enhancements based on observed behavior | 🟢 Future |

**Phase 0 MVP Definition:** Full value proposition working end-to-end:
- **Fiat onramp:** Sender → Seller (Bizum/cash) → Covenant funded → Recipient notified
- **Merchant off-ramp:** Recipient → Merchant (cash exchange) → BCH received via `merchantCashout`

---

## Current Implementation (Phase 0 — August 2026)

**Production-proven components:**

| Component | What It Does | Status | Doc |
|-----------|-------------|--------|-----|
| **Multi-Wallet** | Sender/recipient/merchant wallet switching, Room persistence | ✅ Working | [wallet.md](wallet.md) |
| **CovenantWebView** | Kotlin ↔ JS bridge, CashScript SDK integration, P2SH32 address generation | ✅ Working (v0.2 hybrid: compute-only) | [webview-covenant-bridge.md](webview-covenant-bridge.md) |
| **CovenantBuildService** | v0.2: Kotlin network ops (UTXO fetch + broadcast, native TCP) | ✅ Working | [webview-covenant-bridge.md](webview-covenant-bridge.md) |
| **ElectrumClient** | Balance queries, transaction broadcast, UTXO management | ✅ Working | [connection-management-patterns.md](connection-management-patterns.md) |
| **NotificationListener** | Bank-notification parsing (auto-fund); coordination is **Nostr** (NIP-17) — Telegram = fallback | ✅ Working | [notification-bot.md](notification-bot.md) |
| **Connection Management** | TCP cooldown (5s after balance query), WebSocket cleanup, manual updates | ✅ Working (v0.2: WebSocket only for brief UTXO fetch) | [connection-management-patterns.md](connection-management-patterns.md) |
| **SendViewModel** | v0.2: viewModelScope transaction state, pending_transactions DB, rebroadcast, background confirmation (RS083) | ✅ Working | [state-management.md](state-management.md) |

**Covenant v2.7.1:** All 5 spending paths implemented (claim, merchantCashout, refund, abort, sellerRecoverBuffer); v2.7.1 exercised end-to-end on testnet3 (atomic single-input spends + abort escape)

**v0.2 hybrid architecture (Aug 20-21):** All 4 covenant operations (CREATE/REFUND/CLAIM/ABORT) now build in the WebView and broadcast from Kotlin. WebView is compute-only. Multi-device reliability restored (the WebSocket connection-accumulation bug is eliminated at the root).

**Evidence:** First inter-device claim August 10, 2026 ([TXID](https://tbch.loping.net/tx/193c3c9e5287e13cc56e1401aed55de34db9a375312e052807aea060e58e3d96))

**Navigation (2026-12):** standard mode shows only **Home** (balance, active remittance, activity/history) — the sender-first surface. `Advanced` mode adds **Market** (the bulletin board: Buy/Sell, filters by asset/payment method, fee sort), **Trade** (seller/merchant surfaces), publish and self-fund.

**See complete flow:** [claim-flow-end-to-end.md](claim-flow-end-to-end.md)

---

## Phase-Ranked Feature Map

### Phase 0 (In Development)

| Feature | Status | Notes |
|---------|--------|-------|
| Multi-wallet management | ✅ Done | Room database, WalletManager, reactive UI |
| Covenant v2.7.1 (5 paths) | ✅ Done | Atomic single-input + abort escape; exercised e2e on testnet3 |
| WebView + CashScript SDK | ✅ Done | v0.2 hybrid: compute-only (build/sign), broadcast in Kotlin |
| ElectrumClient (balance/broadcast) | ✅ Done | TCP + WebSocket support |
| **Nostr** coordination (NIP-17) | ✅ Done | Primary transport; Telegram = test/fallback |
| Connection management patterns | ✅ Done | TCP cooldown, cleanup, manual updates |
| Self-funded sender flow | ✅ Done | Also a real future use case (BCH stable, B2B, CEX savings) |
| **v0.2 hybrid (build + Kotlin broadcast)** | ✅ Done | CREATE/REFUND/CLAIM/ABORT all hybrid (Aug 20-21) |
| **Seller auto-funding (cash-in-person)** | ✅ **E2E-proven** | Sender creates unfunded (funderPubkey=seller) → seller verifies funderPubkey → confirms cash in Trade tab → funds. 4-device E2E Sep 8 |
| **Refund (funder≠sender)** | ✅ **E2E-proven** | Sender refunds seller-funded covenant; buffer → seller automatically (Sep 8) |
| **Nostr coordination (DM)** | ✅ Done | NIP-17 gift-wrapped DMs (NIP-44) via OkHttp; works on cell data. Telegram is now fallback only |
| **Bulletin board** | ✅ Working (Phase 0) | Nostr (NIP-99) discovery — signed listings cached locally; the per-merchant identity anchor is live on mainnet (on-chain listing enumeration is not supported by Fulcrum) |
| **Payment alias + same-key identity** | ✅ Shipped | Display name + two payment words derived from the address; same-key Nostr `npub`; signed identity event (kind `30078`, `d=asgaya-identity`) — no on-chain registration; the bank reference is a short `Name#NNNN` label |
| **Merchant cash-out flow** | ✅ DONE on-chain | Merchant-first, TXID `05301369...` (Sep 1, 2026); merchant role needs no Telegram (QR/paste, tablet-tested) |
| **Market tab** (the board) | ✅ Working | The bulletin board as a **first-class tab**: **Buy/Sell**, filter by **asset · payment method**, sort by **fee**; a seller posts and re-prices an ad (Oct 10) |
| **Card in person** | ✅ Working | A **second physical rail** (alongside cash in person): a Settings toggle + a publish chip + method-specific instructions (Oct 11) |
| **First BCH seller (Suso)** | 🔨 Needed | MVP validation requires real seller |

### Phase 0+ (During Testing — Opportunistic)

| Feature | Why 0+ | Notes |
|---------|--------|-------|
| **Seller device health** | Already built! | RS072/RS075 DeviceHealthMonitor.kt exists; needs integration + bulletin board ranking |
| **Stability layer** | Retention incentive | **HAu** conditional Phase 0+ pilot; **H€** Phase 1+ — design only, not built; legal review pending (`stability-layer.md`) |
| **Kraken API** | Volume dependent | Manual/mining covers Phase 0; automate when needed |

### Phase 1+ (Post-MVP)

| Feature | Why defer | Notes |
|---------|-----------|-------|
| Offline-first | Can wait | Online-only acceptable for MVP |
| Own Nostr relay | Operational burden | Public relays sufficient; revisit if reliability issues |
| Cross-border expansion | Progressive rollout | Spain→Venezuela first, then PagoMóvil/M-Pesa |
| Multi-covenant batching | Optimization | Not needed at MVP scale |

---

## Component Documentation

### Phase 0 (Implemented / In Progress)

1. **[claim-flow-end-to-end.md](claim-flow-end-to-end.md)** ✅  
   Complete August 10 flow, architecture decisions, production evidence

2. **[connection-management-patterns.md](connection-management-patterns.md)** ✅  
   TCP cooldown, WebSocket cleanup, manual updates, seller resolution notifications (production-proven Aug 8-10)

3. **[webview-covenant-bridge.md](webview-covenant-bridge.md)** ✅  
   Kotlin ↔ JavaScript bridge, CashScript SDK bundling, Webpack config (4 claims + 3 refunds validated)

3b. **[merchant-cashout-flow.md](merchant-cashout-flow.md)** ✅  
   Merchant-first cashout (merchant pre-signs, recipient co-signs); first on-chain transaction Sep 1, 2026

4. **[asgaya-trinity.md](asgaya-trinity.md)** ✅  
   Create → Send → Claim architecture, scope boundary (wallet not infrastructure)

5. **[two-layer-architecture.md](two-layer-architecture.md)** ✅  
   Covenant (permissionless) vs Client (opinionated) separation principle

6. **[wallet.md](wallet.md)** 🔨  
   Multi-wallet ✅, BIP39 import/restore ✅ (12–24 words), payment alias + same-key identity ✅ (no on-chain registration)

7. **[notification-bot.md](notification-bot.md)** ✅  
   Nostr NIP-17 coordination blocks (`[FUND_COVENANT]`, `[COVENANT_V25]`, `[COVENANT_RESOLVED]`, `[ASGAYA_CONTACT_V1]`), bank/Bizum notification parsing, contact prefill; Telegram = test/fallback (Phase 1+ design in the doc)

8. **[state-management.md](state-management.md)** 🔨  
   Wallet storage ✅ (Room + WalletEntity), covenant tracking (Phase 0+), bulletin board cache (Phase 0+)

### Phase 0+ / Phase 1+ (Future)

9. **[bulletin-board.md](bulletin-board.md)** — listing discovery & seller/merchant matching *(on-chain query mechanism under review — see the doc's limitation note)*
10. **[nostr.md](nostr.md)** — ✅ **Implemented (Phase 0):** relay management, NIP-17 gift-wrapped DMs, payment coordination
11. **[stability-layer.md](stability-layer.md)** — HAu (Phase 0+ pilot) / H€ (Phase 1+) token detection, AnyHedge integration, merchant retention hook
12. **[offline-first.md](offline-first.md)** — Offline queue, cache strategies, sync patterns

**Legend:**
- ✅ Production-proven
- 🔨 Partially implemented or in progress
- No icon = Phase 1+ (design complete, not implemented)

---

## Key Implementation Challenges

**Phase 0 challenges (learned during Aug 2026 work):**
- **Connection management:** TCP cooldown prevents throttling; `finally` blocks prevent leaks
- **WebView broadcast instability:** WebView JS timers pause on screen-off → WebSocket hangs + connection accumulation. **Solved Aug 20 via v0.2 hybrid** — Kotlin owns the network, WebView does compute only
- **`send()` vs `build()`:** CashScript's `send()` polls for confirmation up to 10 min; `build()` returns signed hex locally. Always `build()` + Kotlin broadcast
- **UTXO field conventions:** libauth uses `tx_hash`/`tx_pos`; CashScript SDK uses `txid`/`vout`. Mixing them crashes with "reading 'length'" (Aug 21)
- **Covenant state sync:** Manual "Update Status" button works; background polling is Phase 0+
- **WebView bridge:** CashScript SDK integration solved manual encoding bugs; 10MB bundle acceptable

**Phase 0+ challenges (deferred):**
- **Notification bot reliability:** Must not miss payments (seller loses money); RS072 DeviceHealthMonitor addresses this
- **Payment-alias collisions:** same full alias on another address is rejected by the signed identity event ✅ (implemented)
- **Offline queue management:** Queue size limits, stale item expiry (Phase 1+ when offline-first implemented)
- **Key recovery UX:** BIP39 recovery phrase (12–24 words) + manual WIF import (legacy/rescue) ✅

**See component docs for detailed solutions.**

---

## External Dependencies

**Phase 0 (in use):**
- **Electrum/Fulcrum servers** — public **testnet3** servers (a local node is used first during development; never ship a LAN address). The app is **testnet3-only** for now (v0: mainnet default + testnet flavour). Phase 0+ adds redundancy (3-5 servers).
- **Oracle** — `https://oracle.asgaya.org/oracle/price` (signed 16-byte price + time); the app ships the oracle pubkey. *Development feed — the price may be stale.*
- **Nostr relays** — NIP-17 DMs are **live**; public relays (the current app: `wss://relay.asgaya.org`); the protocol allows any relay
- **Telegram app** - Testing tool + fallback for parameter coordination

**Phase 0+ (planned):**
- **Bank apps** - NotificationListener for seller auto-funding (Bizum, PagoMóvil)
- **Kraken API** - Optional BCH replenishment when manual/mining insufficient

**See component docs for integration details.**

---

## Related Documentation

**Conceptual (read first):**
- [The Mechanism](../../the-mechanism/README.md) - How covenants, bulletin board, Nostr work from user perspective
- [User Journeys](../../user-journeys/README.md) - Sender, recipient, merchant, trader flows
- [Why This Design](../../why-this-design/README.md) - Architectural constraints & rationale

**Implementation (covenants):**
- [Covenant Version History](../covenants/version-history.md) - v2.7.1 evolution, all 5 spending paths
- [Manual Construction](../covenants/manual-construction.md) - Future: pure Kotlin covenant building (Phase 1+ migration from WebView)

**Research:**
- RS070 - Android app development decisions
- RS072 - Notification listener + device health monitoring (DeviceHealthMonitor.kt exists!)
- RS075 - Android app health detection (battery, app status, permissions)
- RS082 - 0-conf security economics for remittances
- RS083 - Transaction broadcast UI patterns (ViewModel, navigate-on-success, rebroadcast; hybrid architecture validation)

**Media (Phase 0+ content refresh needed):**
- **Radio Asgaya** 📻 - a podcast series on the project; content needs a re-audit against the current covenant + funder principle before public use

---

## Success Criteria

**Phase 0 success (August 10, 2026):** ✅ Achieved
- Core flow working (covenant creation → funding → claiming)
- Production evidence (inter-device claim, all paths validated)
- Architecture decisions proven (WebView, connection patterns, Nostr coordination)

**Full MVP success (Phase 0 ongoing):** 🔨 In Progress
- Seller auto-funding + refund (funder≠sender) E2E-proven ✅ (Sep 7-8)
- Merchant cash-out integrated + tablet-tested ✅ (Sep 8)
- Nostr coordination ✅ **working** (NIP-17 DMs; Telegram is fallback)
- Bulletin board functional (merchant/seller discovery) — later (Phase-0 beta)
- First real seller (Suso) + first real merchant

**Documentation success:** ✅
- Contributors know what exists (don't search for non-existent code)
- Future vision preserved (don't lose the architecture)
- AI-readable (knowledge base tested Aug 14)

---

## Navigation

**[🏠 Home](../../index.md)** | **[↑ Implementation](../README.md)** | **[📖 Glossary](../../glossary.md)**

**This section:** [Android App](README.md)  
**Related:** [Covenants](../covenants/version-history.md) | [The Mechanism](../../the-mechanism/README.md)

---

**Last updated:** 2026-12-27 (sender-first flow, contacts, BIP39, payment alias, same-key identity)  
**Status:** Phase 0 — the board and the direct sale are live on mainnet; the covenant remittance and the sender-first app are on testnet3  
**Evidence:** First inter-device claim TXID 193c3c9e5287e13cc56e1401aed55de34db9a375312e052807aea060e58e3d96
