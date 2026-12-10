export interface Observation {number:number;timestamp:number;date:string;hash:string;stateRoot:string;receiptsRoot:string;transactionCount:number;gasUsed:number;gasLimit:number;chainId?:number}
export interface Capsule {payload:Record<string,unknown>;algorithm:'SHA-256';integrity:string}
export function buildCapsule(observation:Observation,options?:{source?:'rpc-observation'|'synthetic-fixture';scope?:['state']}):Capsule;
