import test from 'node:test';
import assert from 'node:assert/strict';
import { encodeCashAddress, hash160, binToHex, hexToBin, sha256 } from '@bitauth/libauth';
import { schnorr } from '@noble/curves/secp256k1';
import {
  buildIdentityIndex,
  indexRecords,
  paymentWordsForAddress,
  paymentAlias,
  verifyIdentityEvent,
} from './identity.js';

// Public event published by Gaëlle on 2026-12-27 (testnet3 wallet, same-key).
const GAELLE_EVENT = {
  pubkey: 'd979bdf3c41f8bc035958b07263c8693b3c085a70b494e833dadcabdcb2b3d03',
  created_at: 1798376312,
  kind: 30078,
  tags: [['d', 'asgaya-identity'], ['t', 'asgaya-identity']],
  content: '{"version":1,"name":"Gaelle","address":"bchtest:qzm6vl6gsamq9zr5uxplxlyluudla98lecf2mlzc76"}',
  id: 'c0a9ea8ce2acdabe9540ae46e462966a23bacbcbdfb57e51023bd50a828921e5',
  sig: 'e8d79297266daf585f45e3d1f48a225ea3fbdf6f2ac5ea05899788e7648e4716a6f685fee3e938a18f9c46110a668526a1c4a1f836237413fe9579721c59ed68',
};

function testKey(byte) {
  const priv = hexToBin(byte.repeat(32));
  const xOnly = schnorr.getPublicKey(priv);
  const compressed = new Uint8Array(33);
  compressed[0] = 0x02;
  compressed.set(xOnly, 1);
  const payload = hash160(compressed);
  const encoded = encodeCashAddress({ prefix: 'bitcoincash', type: 'p2pkh', payload });
  return { priv, xOnlyHex: binToHex(xOnly), address: encoded.address };
}

function signedIdentityEvent(key, name, createdAt) {
  const tags = [['d', 'asgaya-identity'], ['t', 'asgaya-identity']];
  const content = JSON.stringify({ version: 1, name, address: key.address });
  const serialized = JSON.stringify([0, key.xOnlyHex, createdAt, 30078, tags, content]);
  const idHex = binToHex(sha256.hash(new TextEncoder().encode(serialized)));
  const sig = schnorr.sign(hexToBin(idHex), key.priv);
  return { pubkey: key.xOnlyHex, created_at: createdAt, kind: 30078, tags, content, id: idHex, sig: binToHex(sig) };
}

test('derives the two payment words from the address payload', () => {
  const address = 'bchtest:qzm6vl6gsamq9zr5uxplxlyluudla98lecf2mlzc76';
  assert.deepEqual(paymentWordsForAddress(address), ['actress', 'physical']);
  assert.equal(paymentAlias('Gaelle', address), 'Gaelle actress physical');
});

test('validates a signed identity event and indexes its alias', () => {
  const rec = verifyIdentityEvent(GAELLE_EVENT);
  assert.ok(rec);
  assert.equal(rec.alias, 'Gaelle actress physical');
  assert.equal(rec.npub, GAELLE_EVENT.pubkey);
  const idx = buildIdentityIndex([GAELLE_EVENT]);
  assert.equal(idx.records.length, 1);
  assert.equal(idx.collisions, 0);
});

test('rejects tampered content and wrong-key events', () => {
  assert.equal(verifyIdentityEvent({ ...GAELLE_EVENT, content: GAELLE_EVENT.content.replace('Gaelle', 'Elena') }), null);
  assert.equal(verifyIdentityEvent({ ...GAELLE_EVENT, pubkey: '00'.repeat(32) }), null);
  assert.equal(verifyIdentityEvent({ ...GAELLE_EVENT, kind: 1 }), null);
});

test('keeps the latest signed event per pubkey', () => {
  const key = testKey('11');
  const older = signedIdentityEvent(key, 'Elena', 1000);
  const newer = signedIdentityEvent(key, 'Elena Updated', 2000);
  assert.ok(verifyIdentityEvent(older));
  assert.ok(verifyIdentityEvent(newer));
  const idx = buildIdentityIndex([older, newer]);
  assert.equal(idx.records.length, 1);
  assert.equal(idx.records[0].name, 'Elena Updated');
});

test('marks a full-alias collision on another address', () => {
  const key = testKey('22');
  const recA = verifyIdentityEvent(GAELLE_EVENT);
  const recB = verifyIdentityEvent(signedIdentityEvent(key, 'Other', 3000));
  const idx = indexRecords([
    { ...recA, alias: 'Elena gold canyon', name: 'Elena' },
    { ...recB, alias: 'Elena gold canyon', name: 'Elena' },
  ]);
  assert.equal(idx.records.length, 2);
  assert.equal(idx.collisions, 2);
  assert.ok(idx.records.every((r) => r.collision));
});
