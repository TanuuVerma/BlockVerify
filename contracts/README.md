# Blockchain integration status
The registry is in explicit database demo mode. No wallet is connected, contract deployed, or blockchain transaction executed.

The Solidity source is served at `public/contracts/BlockVerify.sol`. Compile with Solidity 0.8.24 or newer and deploy on Sepolia with an administrator account. The administrator authorizes issuer addresses. Issuers register document IDs and raw SHA-256 bytes32 hashes, and only the original issuer may revoke a record.

Before enabling live mode, add a wallet adapter, network checks, contract address configuration, transaction receipt confirmation, database/on-chain reconciliation, and reads from `verifyDocument`. Never claim on-chain registration before a receipt is confirmed. No private wallet keys belong in the app.
