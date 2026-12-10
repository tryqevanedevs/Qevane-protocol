import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { digest } from '@qevane/core';
import { buildCapsule } from '../src/index.js';
const observation=JSON.parse(readFileSync(new URL('../examples/observation.json',import.meta.url)));
test('builds a compatible capsule without authenticity claims',()=>{
 const c=buildCapsule(observation,{source:'synthetic-fixture'});
 assert.equal(c.integrity,digest(c.payload));
 assert.equal(c.payload.block.authenticated,false);
 assert.equal(c.payload.coverage.chainWitnesses,false);
 assert.equal(c.payload.source,'synthetic-fixture');
});
test('rejects unsupported scope and malformed values',()=>{
 assert.throws(()=>buildCapsule(observation,{scope:['code']}));
 assert.throws(()=>buildCapsule({...observation,gasUsed:-1}));
});
