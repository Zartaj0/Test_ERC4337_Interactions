# Sample Account Abstraction Experimental Project

### This project includes multiple ways to interact with an ERC4337 wallet, bundlers and paymasters.

### Multiple scripts has been written inside the scripts folder to test out different services like stackUp, Pimlico, base etc. 

## Local setup

Use Node.js 24 and install [Foundry](https://getfoundry.sh/) for the Hardhat Foundry plugin. Use npm with the checked-in `package-lock.json`.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npx hardhat test
node scripts/Fusion.js
```

`scripts/Fusion.js` builds a sample order offline. `scripts/inch.js` submits a signed Polygon order and reads `FUSION_RPC_URL`, `FUSION_PRIVATE_KEY`, and `FUSION_API_KEY` from the environment.

The account abstraction scripts use `AA_PRIVATE_KEY`. `scripts/Aa.js` accepts an optional `STACKUP_PAYMASTER_URL`. `scripts/Pim.js` also needs `PIMLICO_RPC_URL`, `PIMLICO_BUNDLER_URL`, and `PIMLICO_PAYMASTER_URL`.

Legacy account abstraction and Safe Auth SDKs, along with Hardhat 2, still bring in `elliptic`. The advisory has no patched release. [GitHub advisory GHSA-848j-6mx2-7j84](https://github.com/advisories/GHSA-848j-6mx2-7j84)
