# The Wallet: Your BCH, Your Identity
**📖 Unfamiliar terms?** See the [glossary](../../glossary.md) for definitions.

**Non-custodial. Pseudonymous. Open source.** Your keys, your **payment alias**, your control.

---

## What It Is

A standard Bitcoin Cash wallet with one critical addition: a **payment alias** for your identity. Not a bank account. Not a company holding your funds. Just a regular BCH wallet where you control the keys, paired with a human-friendly name that replaces phone numbers and long addresses — with **nothing written on-chain**.

When María sends money to Elena, she picks Elena's contact (**name + two payment words**, e.g. `Elena gold canyon`) instead of a 42-character address. The wallet resolves it to Elena's BCH address.

---

## Two Core Functions

**1. Hold Your Bitcoin Cash** – Send, receive, check balance, view history. Import or restore a wallet with a **BIP39 recovery phrase (12–24 words)**; write it down — that phrase restores your BCH. (A raw WIF import still works as a legacy/rescue path.) No company can freeze or block your funds.

**2. Establish Your Identity with a Payment Alias** – Your identity is your BCH key:

- **Payment alias** — a display name of your choice plus **two payment words** derived from your BCH address (the same words on testnet and mainnet). Nothing is registered on-chain, it costs nothing, and it works offline.
- **Same-key Nostr identity** — your Nostr public key (`npub`) is the x-coordinate of your BCH public key (BIP-340 x-only). Anyone can verify the link offline; there is no second key to manage.
- **Signed identity event** — a Nostr event (kind `30078`, `d=asgaya-identity`) publishes `{version, name, address}` signed by that same key. Clients verify the signature and the key binding; a **collision** is the same full alias claimed for a different address (re-using the same address is an update). Mercar's **Identities** directory lists the verified aliases and warns about collisions.

---

## How the Payment Alias Works

**No registration:** pick a name; the app derives the two payment words from your BCH address. The alias is `Name word1 word2` (e.g., `Elena gold canyon`).

**Using it:** share your contact card (QR, Copy, Share). To send, pick the recipient from your contacts — the contact carries the address, the alias and the same-key `npub`.

**Why the words:** they are derived from the address payload, so the alias binds to the address — the same address always gives the same words on mainnet and testnet. They are **not secret** and **not a recovery phrase**; never back up a wallet with them.

**Privacy:** no on-chain registration for ordinary users. The alias lives in your contacts and in your signed Nostr identity event; your address is revealed to the people you transact with, not to the whole chain.

**Why not Cash Accounts?** We considered Cash Accounts (`Name#number`, registered on-chain). They work, but Asgaya's goals are better served without an on-chain identity transaction: no cost in sats, no public registration, no indexer dependency, and a deterministic alias that works offline. If you already hold a Cash Account, reuse its name and add your two payment words — no registration is needed in Asgaya. The bank-reference field keeps a short legacy `Name#NNNN` label (wallet label + the last 4 characters of the public key; Bizum strips the `#`).

The alias serves the same roles Cash Accounts served in our earlier design:

1. User identifier (María picks Elena's contact/alias)
2. Covenant field (Elena's BCH address as recipient)
3. Payment reference (the short `Name#NNNN` label in the bank transfer concept field)
4. Bot lookup key (match a bank payment → the covenant)

…without a central coordinator and without writing identity data to the chain.

---

## How the Wallet Connects to the Other Gears

The wallet is the foundation for the other Asgaya components.

- **Bulletin Board:** your alias and same-key `npub` identify you on listings. Sellers and buyers publish signed listings (NIP-99) and are contacted over Nostr; a small on-chain **identity anchor** (live on mainnet) verifies the merchant's claim — separate from the payment alias.
- **Nostr:** the same key signs Nostr events (npub = x-coordinate of the BCH key). When you select a counterparty, you message them over Nostr — encrypted, peer-to-peer.
- **Notification Bot:** reads your bank notifications locally (no credentials); with the wallet key it can pick up a payment offer and complete the flow.

---

## Wallet Features

**Phase 0 (shipped):**
- Standard BCH wallet (send, receive, balance, history)
- BIP39 recovery phrase import (12/15/18/21/24 words, with word autocomplete; BIP44 `m/44'/145'/0'/0/0`); raw WIF import as legacy/rescue
- Payment alias (name + two payment words) and same-key Nostr identity
- Identity events (kind `30078`, `d=asgaya-identity`) published to the relay
- Contacts (share/QR, edit, delete) with contact prefill from bank notifications
- QR code generation / scan
- Fiat balance display (BCH → EUR, VES, USD)
- Transaction history with covenant status
- Recovery phrase backup and restore

**Phase 1+ (planned):**
- Multiple accounts per wallet
- Reputation score display
- Multi-sig support

---

## Recovery

**You have your recovery phrase:** restore the wallet on any device; your BCH returns. Your payment words are derived from the address, so they come back automatically; the display name can be entered again (or read from your signed identity event).

**You lost your recovery phrase:** the BCH is gone. Write down your 12–24 words; that's the only backup.

---

## Security Model

The app knows your public keys and transaction history; it never knows your recovery phrase or PINs. All sensitive data stays encrypted on your phone. The code is open source; anyone can audit it.

---

## Why Bitcoin Cash

| Feature | BCH | BTC |
|---------|-----|-----|
| **Transaction fees** | ~€0.002 | €5–50 |
| **Covenant support** | Native | None (requires centralized escrow) |
| **Identity cost** | Free (payment alias; no on-chain write) | — |
| **Design philosophy** | Peer‑to‑peer electronic cash | Digital gold |

BCH is the only Bitcoin that can scale for €100 remittances with sub‑cent fees and covenant‑enforced trustlessness.

---

## Comparison to Other Wallets

| Feature | Traditional BCH Wallet | Asgaya Wallet |
|---------|------------------------|---------------|
| Send/Receive BCH | ✅ | ✅ |
| Non‑custodial | ✅ | ✅ |
| Human-friendly alias | Some (Cash Accounts) | Payment alias (no on-chain registration) |
| Covenant creation | Manual | One‑tap |
| Bulletin board discovery | No | Built‑in |
| Nostr messaging | No | Integrated |
| Notification bot | No | Automated |

Asgaya is a specialised wallet for remittances. Your keys work in any BCH wallet — no lock‑in.

---

## Key Takeaways

1. **Non‑custodial** — Your keys, your coins. No intermediary.
2. **Payment alias as identity** — Name + two payment words derived from your address; no on-chain registration, free, easy to share.
3. **Same-key Nostr** — npub = x-coordinate of your BCH key; signed identity events (kind `30078`).
4. **Pseudonymous by default** — Use nicknames or real names, your choice.
5. **Foundation for the other gears** — Bulletin board, Nostr, and notification bot all depend on the wallet.
6. **Open source** — Audit the code; no key leakage possible.

---

## Navigation

**[🏠 Home](../../index.md)** | **[↑ The Mechanism](../README.md)** | **[📖 Glossary](../../glossary.md)**

**Related:** [Bulletin Board](../bulletin-board/README.md) · [Nostr](../nostr-coordination/README.md) · [Notification Bot](../notification-bot/README.md) · [Stability Layer](../stability-layer/README.md)
