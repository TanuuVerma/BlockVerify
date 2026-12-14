## BlockVerify – Blockchain-Based Digital Document Authentication & Verification



📌## About the Project

BlockVerify is a blockchain-based digital document authentication and verification platform designed to ensure the authenticity, integrity, and transparency of digital documents.

The platform uses blockchain technology to provide a secure and tamper-resistant verification mechanism, helping institutions and organizations reduce document forgery and unauthorized modifications.

It provides separate dashboards for document issuers and verifiers, allowing authorized institutions to issue documents and users to verify their authenticity efficiently.

✨## Key Features

- Issuer Dashboard: Allows authorized institutions to issue and manage digital documents.
- Verifier Dashboard: Enables users to verify document authenticity.
- Blockchain-Based Verification: Uses blockchain to maintain tamper-resistant document records.
- QR Code / Document Lookup: Supports convenient document verification.
- Document Revocation: Allows issued documents to be revoked when required.
- Institutional Dashboard: Displays document statistics and verification activity.
- Audit Logs: Maintains records of document-related activities.
- Responsive Interface: Designed to work on both desktop and mobile devices.


## Development

Prefer working locally? You need Node.js and pnpm 

```sh
git clone <this-repository-url>
cd <repository-name>
pnpm i
pnpm dev
```

🛠️## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
- Blockchain: Ethereum
- Smart Contracts: Solidity
- Cryptography: ECDSA
- Version Control: Git and GitHub

⚙️## Project Workflow

- An authorized institution issues a digital document.
- Document-related verification data is recorded using the blockchain mechanism.
- A unique document identifier or QR code can be used for lookup.
- A verifier submits the document details for verification.
- The system checks the recorded information and displays the verification status.
- Revoked documents are identified during verification.
