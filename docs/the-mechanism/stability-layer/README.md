# HAu: The Gold Stability Layer (Phase 0+ Pilot)

> **Status: Phase 0+ conditional pilot — design only, not built.**  
> **HAu (gold-linked)** is the first candidate, offered to merchants who cash out a remittance covenant. **H€ (EUR)** and other H-tokens are **Phase 1+**. **Phase 0 is BCH-only.** Legal review and technical validation are pending.

**📖 Unfamiliar terms?** See the [glossary](../../glossary.md) for definitions.

---

## Why This Layer Exists

Asgaya's first job is to deliver BCH to a recipient with the value protected by the volatility buffer during the covenant. After a merchant cashes out, they hold BCH and may need to convert it before paying suppliers. Merchant conversations in 2026 show a clear pattern:

- Merchants sell BCH **immediately** and are sceptical of crypto in general.
- That scepticism is also an opportunity: merchants want stable value, just not a volatile asset.
- If Asgaya offers no non-fiat alternative, the bulletin board will fill with external stablecoins (USDC/USDT and BCH-native PUSD/MUSD).
- Even with stablecoins available, listings offering **fiat** are likely preferred where local rails work well: for example bolívares by Pago Móvil in Venezuela, or reais by Pix in Brazil.
- Exchanging BCH for **goods** is the most interesting near-term alternative.
- There is a suspected **undeclared demand for gold-linked value** as savings, especially where trust in fiat and volatile crypto is low.

**HAu is a narrow, non-fiat answer to that gap.** It is not a general-purpose stablecoin and it does not replace the Phase-0 BCH flow.

**Symbolic framing:** remittance money is the compensation for migrant labour. Creating HAu only when a merchant cashes out a remittance covenant ties the token to the original "proof of work" in the human-labour sense: value earned by work. In technical documentation we call this **labour-backed**; it is not consensus proof of work.

---

## Phase Placement

| Phase | What happens | H-tokens |
|---|---|---|
| **Phase 0** | Prove the BCH remittance loop with real users and merchants. BCH only. | None. |
| **Phase 0+** | Conditional **HAu** pilot: non-fiat gold-linked option, tied to remittance cash-outs. | **HAu only** |
| **Phase 1+** | Multi-corridor growth and broader stability options. | **H€** and other H-tokens |
| **Phase 2+** | Commodity tokens, H-basket, purchasing-power research. | Separate research / future |

**Timing:** Phase 0 ends when a merchant publishes their bulletin-board ad **organically**. That is the right moment to launch HAu, **only if we are prepared**.

**Phase-0 risk:** if BCH drops enough to trigger the covenant's abort path, BCH returns to the sender at the lower value. The sender can feel cheated if this is not explained clearly. Phase 0 must disclose this risk before confirmation; abort-path protection is not part of the initial HAu pilot.

---

## What HAu Is (and Is Not)

**HAu is:**

- A gold-linked token (CashTokens) backed by an AnyHedge position.
- A **utility / volatility-protection instrument** minted at a remittance cash-out endpoint.
- A way for a merchant to keep value in a non-fiat unit instead of selling BCH immediately.

**HAu is not:**

- A general-purpose stablecoin or money substitute.
- An investment product or a promise of yield.
- Freely mintable by anyone, or mintable from arbitrary BCH purchases, mining or transfers.

**Design target:** AnyHedge contracts with user-side minting; Asgaya provides infrastructure and never custodies funds. The exact gold unit, redemption mechanics and legal classification remain open until the gates pass.

---

## The Pilot Flow (Merchant Cash-out)

1. A remittance covenant is claimed by a merchant (`merchantCashout()`).
2. The merchant's wallet offers: **keep BCH** or **convert to HAu** (gold-linked value).
3. If the merchant chooses HAu:
   - Check the bull pool has capacity for this asset.
   - Create an AnyHedge contract: merchant is short BCH vs gold, the pool takes the BCH long side.
   - Mint HAu tokens to the merchant's wallet.
4. The merchant holds gold-linked value and can later redeem or sell according to the liquidity design.
5. If the pool is exhausted, the merchant keeps BCH (graceful fallback).

**Initial mint restriction:** only at merchant cash-out from a remittance covenant. Arbitrary BCH, exchange purchases, mining rewards and abort refunds do not mint HAu in the pilot.

**Liquidity directions (design, not yet built):**

- Burn/hold until settlement for full value, or
- Sell to a liquidity provider at a small discount, or
- Trade peer-to-peer on the bulletin board.

Pool size, contract duration, spread and auto-renewal are **hypotheses to validate**, not commitments. They must not be hardcoded into merchant expectations.

---

## Phase 0+ Gates (all required)

1. **Legal review** of restricted-minting HAu and the user-minting model (Spain/EU and merchant jurisdictions).
2. **Technical compatibility** of AnyHedge payout/claim contracts with CashTokens and the covenant cash-out path.
3. **BCH/XAU oracle** available and reliable with a fallback; never a hardcoded price.
4. **Small, controlled bull pool** with explicit accounting and loss rules.
5. **Enforceable or verifiable mint restriction** — only remittance cash-outs can mint.
6. **Merchant demand validation** — fiat vs goods vs HAu; presented as a gold balance, not as "crypto".

Until these gates pass, HAu remains a design and a research track, not a launched feature.

---

## Oracles

- **HAu (gold):** BCH/XAU through existing feeds. The likely chain is BCH/USD + USD/XAU (LBMA/CME/COMEX); an EUR-denominated route may be simpler if reliable EUR/XAU data exists. Open research in [Price Discovery](price-discovery.md).
- **H€ (Phase 1+):** BCH/EUR with BCH/USD + USD/EUR as fallback.
- Oracle failure must block new minting without breaking existing tokens.

---

## Open Questions

- Will merchants actually hold HAu, or still prefer fiat or goods?
- Is gold-linked value understood as savings rather than as another crypto token?
- Can AnyHedge contracts power a CashTokens claim contract cleanly?
- What liquidity and redemption path makes HAu useful without a large founder pool?
- How is the mint restriction enforced or verified in the contract and app?
- What does the legal review say about the utility-token framing?
- What is the right unit and symbol convention (HAu, BCMR metadata)?

---

## Long-Term Vision (Conditional, Not a Phase-0 Commitment)

If BCH remains volatile after real-world adoption, the same mechanism can support other non-fiat units: commodities (copper, oil, energy) and a market-weighted H-basket. Purchasing-power or CPI baskets would require a separate research project. If BCH stabilises through real-world commerce, merchants hold BCH directly and this layer becomes unnecessary: that is the preferred outcome.

---

## Navigation

**[🏠 Home](../../index.md)** | **[↑ The Mechanism](../README.md)** | **[📖 Glossary](../../glossary.md)**

**Related:** [Price Discovery](price-discovery.md) · [Wallet](../wallet/README.md) · [Bulletin Board](../bulletin-board/README.md) · [Nostr](../nostr-coordination/README.md) · [Notification Bot](../notification-bot/README.md)
