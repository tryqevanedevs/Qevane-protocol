import { readFileSync } from 'node:fs';
import { buildCapsule } from './index.js';
const args = process.argv.slice(2);
const fixture = args.includes('--fixture');
const file = args.find(a=>a !== '--fixture');
try {
 const observation = JSON.parse(readFileSync(file || 0,'utf8'));
 console.log(JSON.stringify(buildCapsule(observation,{source:fixture?'synthetic-fixture':'rpc-observation'}),null,2));
} catch(e) { console.error(e.message); process.exitCode=1; }
