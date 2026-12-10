![Qevane Lens](assets/banner.svg)

# Qevane Protocol

State Capsule v1 construction compatible with Lens's canonical payload digest.

## Local usage

`npm install --ignore-scripts` then `npm test`.

`node src/cli.js --fixture examples/observation.json` emits a synthetic capsule JSON. Pass a single JSON observation from Indexer via stdin by omitting the filename. This builder supports block observation state only; contract code and dependency witnesses are future work. The bundled example is synthetic; pass `--fixture` when using it: `node src/cli.js --fixture examples/observation.json`.

Core is a commit-pinned dependency.

## Ecosystem

[lens](https://github.com/tryqevanedevs/qevane-lens) · [core](https://github.com/tryqevanedevs/Qevane-core) · [protocol](https://github.com/tryqevanedevs/Qevane-protocol) · [verifier](https://github.com/tryqevanedevs/Qevane-verifier) · [indexer](https://github.com/tryqevanedevs/Qevane-indexer) · [sdk](https://github.com/tryqevanedevs/Qevane-sdk) · [archive](https://github.com/tryqevanedevs/Qevane-archive) · [contracts](https://github.com/tryqevanedevs/Qevane-contracts) · [docs](https://github.com/tryqevanedevs/Qevane-docs)

Engineering baseline, not a production deployment.

Official project domain: [qevane.com](https://qevane.com).

[Developer portal source](https://github.com/tryqevanedevs/Qevane-docs) · Intended hostname: `docs.qevane.com` (activation pending).
