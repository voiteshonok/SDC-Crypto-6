## Multi-Signature Wallet – Design, Usage, and Analysis

This project implements a simple **Ether-only multi-signature wallet** in Solidity.

### Contract Overview

- **Contract**: `MultiSigWallet` (in `contracts/MultiSigWallet.sol`)
- **Solidity version**: `^0.8.20`
- **Owners**: Fixed at deployment; stored in `owners` and `isOwner`.
- **Threshold**: `requiredConfirmations` specifies how many distinct owners must approve a transaction before execution.
- **Transaction lifecycle**:
  - **submitTransaction**: Any owner can propose a transaction (target `to`, `value`, optional `data`).
  - **confirmTransaction**: Owners confirm a pending transaction.
  - **revokeConfirmation**: Owners can revoke their confirmation before execution.
  - **executeTransaction**: Once the confirmation count for a transaction reaches the threshold, any owner can execute it.

Key storage structures:

- `Transaction { address to; uint256 value; bytes data; bool executed; uint256 numConfirmations; }`
- `Transaction[] public transactions;`
- `mapping(uint256 => mapping(address => bool)) public isConfirmed;`

### Access Control and Safety

- **Access control**:
  - `onlyOwner` modifier ensures only registered owners can submit, confirm, revoke, or execute.
  - `txExists`, `notExecuted`, and `notConfirmed` protect transaction operations from invalid states.
- **Security practices**:
  - Uses Solidity 0.8.x built-in overflow checks.
  - Executes external calls following **checks-effects-interactions**:
    - Mark transaction as executed **before** calling the external contract to mitigate re-entrancy.
    - Reverts if the external call fails (`"tx failed"`).
  - Prevents:
    - Duplicate owners.
    - Zero-address owners.
    - Zero-address transaction targets.
    - Duplicate confirmations by the same owner.

### Events

The contract emits events for observability and off-chain indexing:

- `Deposit(sender, amount, balance)`
- `SubmitTransaction(owner, txIndex, to, value, data)`
- `ConfirmTransaction(owner, txIndex)`
- `RevokeConfirmation(owner, txIndex)`
- `ExecuteTransaction(owner, txIndex)`

### How to Deploy and Interact (via Hardhat)

1. **Install dependencies** (already set up in this repo, but for reference):
   - Hardhat and related tooling are specified in `package.json`.
2. **Compile**:
   - Run `npx hardhat compile` in the project root.
3. **Deploy**:
   - Use the provided deployment script `scripts/deploy-multisig.js` (see below).
4. **Interact**:
   - Fund the wallet by sending Ether directly to the contract address (triggers `Deposit` event).
   - Owners call:
     - `submitTransaction(to, value, data)`
     - `confirmTransaction(txIndex)`
     - `revokeConfirmation(txIndex)`
     - `executeTransaction(txIndex)` once confirmations ≥ `requiredConfirmations`.

### Tests

The test file `test/multisig.test.js` (Mocha + Chai with Hardhat) covers:

- Deployment initialization (owners and confirmation threshold).
- Deposits into the wallet and resulting balance.
- Submitting transactions and verifying stored data.
- Confirming and revoking confirmations by multiple owners.
- Executing transactions **only** after the threshold is met.
- Blocking:
  - Duplicate confirmations.
  - Non-owners from calling privileged functions.
  - Execution of already executed transactions.
  - Invalid transactions (e.g., invalid index, invalid `to`, insufficient balance).

To run the tests:

- Start a local Hardhat node: `npx hardhat node`
- In another terminal, run: `npx hardhat test`

### Deployment Script

- Script: `scripts/deploy-multisig.js`
- Usage (against a local Hardhat node):
  - `npx hardhat run scripts/deploy-multisig.js --network localhost`
- Behavior:
  - Reads three signer accounts from Hardhat.
  - Deploys `MultiSigWallet` with those accounts as owners.
  - Sets `requiredConfirmations = 2`.
  - Logs the deployed contract address.

### Security Considerations and Role of Multi-Sig Wallets

- **Security properties**:
  - No single compromised key can drain the wallet; attackers must compromise `requiredConfirmations` distinct owners.
  - Owners can monitor pending transactions and revoke if they suspect compromise.
  - Event logs provide an auditable history of actions.
- **Role in DeFi and governance**:
  - Used to secure **treasury funds** of DAOs and protocols.
  - Controls **administrative keys** (e.g., upgradeable contracts, parameter changes) through multi-party approval.
  - Reduces single-point-of-failure risk in operational teams and custodial setups.

This implementation intentionally keeps the model simple (no dynamic owner management, Ether-only) to focus on the **core multi-signature approval pattern**, which is a foundational building block in many production multisig systems such as Gnosis Safe and similar wallets.


