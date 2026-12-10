import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildCapsule } from '../src/index.js';
const fixture=JSON.parse(readFileSync(new URL('../examples/observation.json',import.meta.url)));
test('rejects contradictory dates and invalid chain IDs',()=>{
  assert.throws(()=>buildCapsule({...fixture,date:'2000-01-01 00:00'}),/date mismatch/);
  assert.throws(()=>buildCapsule({...fixture,chainId:-1}),/chain ID/);
});
test('rejects repeated or unsupported scopes',()=>{
  assert.throws(()=>buildCapsule(fixture,{scope:['state','state']}));
  assert.throws(()=>buildCapsule(fixture,{scope:['code']}));
});
