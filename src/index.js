import { digest } from '@qevane/core';
const hashPattern = /^0x[0-9a-f]{64}$/i;
const integer = v => Number.isSafeInteger(v) && v >= 0;
export function buildCapsule(observation, { source = 'rpc-observation', scope = ['state'] } = {}) {
  const o = observation;
  if (o?.chainId !== undefined && !integer(o.chainId)) throw new TypeError('Invalid chain ID');
  if (!['rpc-observation','synthetic-fixture'].includes(source)) throw new TypeError('Invalid source');
  if (!o || ![o.number,o.timestamp,o.transactionCount,o.gasUsed,o.gasLimit].every(integer) ||
      o.gasUsed > o.gasLimit || typeof o.date !== 'string' ||
      ![o.hash,o.stateRoot,o.receiptsRoot].every(v => typeof v === 'string' && hashPattern.test(v))) {
    throw new TypeError('Invalid block observation');
  }
  if (!Array.isArray(scope) || scope.length !== 1 || scope.some(v=>v !== 'state')) throw new TypeError('Only state scope is implemented by this builder');
  const timestampDate = new Date(o.timestamp);
  if (!Number.isFinite(timestampDate.getTime()) || timestampDate.toISOString().slice(0,16).replace('T',' ') !== o.date) throw new TypeError('Observation date mismatch');
  const block = {number:o.number,date:o.date,protocol:'Network blocks',authenticated:false,hash:o.hash,timestamp:o.timestamp,stateRoot:o.stateRoot,receiptsRoot:o.receiptsRoot};
  if (integer(o.chainId)) block.chainId = o.chainId;
  const payload = {format:'qevane.state-capsule/1',source,block,scope:['state'],coverage:{completeness:'selected fields only',chainWitnesses:false},state:{transactionCount:o.transactionCount,gasUsed:o.gasUsed,gasLimit:o.gasLimit}};
  return {payload,algorithm:'SHA-256',integrity:digest(payload)};
}
