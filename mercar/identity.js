// Payment-alias identity index for Mercar.
//
// Consumes signed Nostr identity events (kind 30078, d=asgaya-identity), verifies them locally
// and derives the two payment words from the BCH address. A relay is only a transport: every
// event is checked here (id, BIP-340 signature, same-key binding, alias words).
import { decodeCashAddress, hash160, binToHex, hexToBin, sha256 } from '@bitauth/libauth';
import { schnorr } from '@noble/curves/secp256k1';
import { wordlist } from '@scure/bip39/wordlists/english';

export const KIND_IDENTITY = 30078;
export const IDENTITY_D_TAG = 'asgaya-identity';
export const ALIAS_DOMAIN = 'asgaya-alias-v1';
export const PAYMENT_WORDS = 2;

const HEX64 = /^[0-9a-f]{64}$/;
const HEX128 = /^[0-9a-f]{128}$/;

export function normalizeName(name) {
  return String(name || '').trim().replace(/\s+/g, ' ');
}

function decodeCashAddr(address) {
  const decoded = decodeCashAddress(String(address || '').trim());
  if (typeof decoded === 'string') throw new Error(decoded);
  if (!decoded.payload || !decoded.payload.length) throw new Error('Empty address payload');
  return decoded;
}

/**
 * Two BIP39 words derived from the BCH CashAddr payload:
 * SHA-256("asgaya-alias-v1" || payload), read in 11-bit big-endian chunks.
 * Same words on mainnet and testnet for the same payload. Not secret; not a recovery phrase.
 */
export function paymentWordsForAddress(address, wordCount = PAYMENT_WORDS) {
  const payload = decodeCashAddr(address).payload;
  const domain = new TextEncoder().encode(ALIAS_DOMAIN);
  const data = new Uint8Array(domain.length + payload.length);
  data.set(domain, 0);
  data.set(payload, domain.length);
  const digest = sha256.hash(data);
  const words = [];
  let bitBuffer = 0;
  let bitCount = 0;
  let byteIndex = 0;
  while (words.length < wordCount) {
    while (bitCount < 11) {
      if (byteIndex >= digest.length) throw new Error('Digest too short');
      bitBuffer = ((bitBuffer << 8) | digest[byteIndex++]) >>> 0;
      bitCount += 8;
    }
    const shift = bitCount - 11;
    const index = (bitBuffer >>> shift) & 0x7ff;
    bitBuffer = shift === 0 ? 0 : (bitBuffer & ((1 << shift) - 1));
    bitCount = shift;
    words.push(wordlist[index]);
  }
  return words;
}

export function paymentAlias(name, address, wordCount = PAYMENT_WORDS) {
  const cleanName = normalizeName(name);
  const words = paymentWordsForAddress(address, wordCount).join(' ');
  return cleanName ? `${cleanName} ${words}` : words;
}

/** Offline same-key binding: the x-only pubkey is the x-coordinate of the BCH address key. */
export function addressMatchesXOnly(address, xOnlyPubKeyHex) {
  try {
    const xOnly = String(xOnlyPubKeyHex || '').trim().toLowerCase();
    if (!HEX64.test(xOnly)) return false;
    const decoded = decodeCashAddr(address);
    if (decoded.payload.length !== 20) return false;
    const expected = binToHex(decoded.payload);
    const xBytes = hexToBin(xOnly);
    for (const prefix of [0x02, 0x03]) {
      const pub = new Uint8Array(33);
      pub[0] = prefix;
      pub.set(xBytes, 1);
      if (binToHex(hash160(pub)) === expected) return true;
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * Parse and cryptographically validate an identity event. Returns a record or null.
 * Checks: kind, d tag, id match, BIP-340 signature, version, name/address, same-key binding.
 */
export function verifyIdentityEvent(ev) {
  try {
    if (!ev || ev.kind !== KIND_IDENTITY) return null;
    const tags = Array.isArray(ev.tags) ? ev.tags : null;
    if (!tags || !tags.some((t) => Array.isArray(t) && t[0] === 'd' && t[1] === IDENTITY_D_TAG)) return null;

    const pubkey = String(ev.pubkey || '').trim().toLowerCase();
    const id = String(ev.id || '').trim().toLowerCase();
    const sig = String(ev.sig || '').trim().toLowerCase();
    if (!HEX64.test(pubkey) || !HEX64.test(id) || !HEX128.test(sig)) return null;

    const createdAt = Number(ev.created_at || 0);
    if (!Number.isFinite(createdAt) || createdAt <= 0) return null;

    const content = String(ev.content ?? '');
    const serialized = JSON.stringify([0, pubkey, createdAt, KIND_IDENTITY, tags, content]);
    const computedId = binToHex(sha256.hash(new TextEncoder().encode(serialized)));
    if (computedId !== id) return null;
    if (!schnorr.verify(hexToBin(sig), hexToBin(id), hexToBin(pubkey))) return null;

    const data = JSON.parse(content);
    if (Number(data.version) !== 1) return null;
    const name = normalizeName(data.name);
    const address = String(data.address || '').trim();
    if (!name || !address) return null;
    if (!addressMatchesXOnly(address, pubkey)) return null;

    const words = paymentWordsForAddress(address);
    return {
      name,
      address,
      npub: pubkey,
      eventId: id,
      createdAt,
      words,
      paymentWords: words.join(' '),
      alias: paymentAlias(name, address),
      collision: false,
    };
  } catch {
    return null;
  }
}

function markCollisions(records) {
  for (const r of records) {
    const alias = String(r.alias || '').trim().toLowerCase();
    r.collision = records.some((o) =>
      o !== r &&
      String(o.alias || '').trim().toLowerCase() === alias &&
      String(o.address || '').toLowerCase() !== String(r.address || '').toLowerCase()
    );
  }
  return records;
}

/** Build lookup maps from already-validated latest records (e.g. from the local cache). */
export function indexRecords(records) {
  const clean = (Array.isArray(records) ? records : [])
    .filter((r) => r && r.npub && r.address && r.alias)
    .map((r) => ({
      ...r,
      words: Array.isArray(r.words) ? r.words : paymentWordsForAddress(r.address),
      paymentWords: r.paymentWords || paymentWordsForAddress(r.address).join(' '),
    }));
  markCollisions(clean);
  const byNpub = new Map();
  const byAddress = new Map();
  for (const r of clean) {
    byNpub.set(String(r.npub).toLowerCase(), r);
    byAddress.set(String(r.address).toLowerCase(), r);
  }
  return { records: clean, byNpub, byAddress, collisions: clean.filter((r) => r.collision).length };
}

/** Verify raw events, keep the latest event per pubkey, detect full-alias collisions. */
export function buildIdentityIndex(events) {
  const seen = new Set();
  const parsed = [];
  for (const ev of Array.isArray(events) ? events : []) {
    const rec = verifyIdentityEvent(ev);
    if (!rec || seen.has(rec.eventId)) continue;
    seen.add(rec.eventId);
    parsed.push(rec);
  }
  const latestByNpub = new Map();
  for (const rec of parsed) {
    const prev = latestByNpub.get(rec.npub);
    if (!prev || rec.createdAt > prev.createdAt) latestByNpub.set(rec.npub, rec);
  }
  const records = [...latestByNpub.values()].sort((a, b) => a.alias.localeCompare(b.alias));
  return indexRecords(records);
}

export function findIdentityForPubkey(index, bchPubkeyHex) {
  if (!index || !bchPubkeyHex) return null;
  const pub = String(bchPubkeyHex).trim().toLowerCase();
  if (!/^0[23][0-9a-f]{64}$/.test(pub)) return null;
  const rec = index.byNpub.get(pub.slice(2));
  return rec && addressMatchesXOnly(rec.address, pub.slice(2)) ? rec : null;
}

export function fetchIdentityEvents(relay, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(relay);
    const sub = `identity-${Math.random().toString(36).slice(2)}`;
    const byId = new Map();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      try { ws.close(); } catch { /* ignore */ }
      resolve([...byId.values()]);
    };
    const timer = setTimeout(finish, timeoutMs);
    ws.onopen = () => ws.send(JSON.stringify(['REQ', sub, { kinds: [KIND_IDENTITY], limit: 500 }]));
    ws.onmessage = (ev) => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch { return; }
      if (msg[0] === 'EVENT' && msg[1] === sub && msg[2]?.id) {
        byId.set(msg[2].id, msg[2]);
      } else if (msg[0] === 'EOSE' && msg[1] === sub) {
        clearTimeout(timer);
        finish();
      }
    };
    ws.onerror = () => {
      clearTimeout(timer);
      if (byId.size) finish();
      else reject(new Error(`relay ${relay} unreachable`));
    };
  });
}

export async function fetchIdentityIndex(relay, timeoutMs = 8000) {
  const events = await fetchIdentityEvents(relay, timeoutMs);
  return buildIdentityIndex(events);
}
