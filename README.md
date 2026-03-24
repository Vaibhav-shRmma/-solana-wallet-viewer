# Solana Wallet Viewer

A lightweight Solana wallet explorer that allows users to view SOL balance, token holdings, and wallet details in real time using direct JSON RPC calls.

This project is built without heavy SDKs and focuses on understanding how Solana RPC works at a low level.

---

## Features

* Validate Solana wallet addresses
* Fetch SOL balance in lamports and convert to SOL
* Display SOL value in USD using CoinGecko API
* Retrieve and display SPL token accounts
* Switch between Mainnet, Devnet, and Testnet
* Copy wallet address to clipboard
* Efficient parallel data fetching using Promise.all

---

## Tech Stack

* JavaScript (ES Modules)
* Solana JSON RPC API
* CoinGecko API
* HTML and CSS
* Vanilla JavaScript (no frameworks)

---

## Project Structure

```
solana-wallet-viewer/
├── api/
│   ├── price.js        # Fetch SOL price
│   └── rpc.js          # RPC calls (balance, tokens)
├── components/
│   ├── balanceCard.js  # Balance UI rendering
│   └── tokenList.js    # Token list rendering
├── utils/
│   └── format.js       # Formatting and validation helpers
├── main.js             # Application logic
├── style.css
└── index.html
```

---

## How It Works

The application interacts directly with Solana RPC endpoints using HTTP requests.

### Balance Fetch

Uses the `getBalance` RPC method to retrieve lamports and converts them to SOL.

### Token Accounts

Uses `getTokenAccountsByOwner` to fetch all SPL token accounts associated with a wallet.

### Price Conversion

Fetches SOL price in USD from CoinGecko and calculates approximate wallet value.

### Parallel Requests

All major data is fetched concurrently:

```javascript
await Promise.all([
  getBalance(address),
  getTokenAccounts(address),
  getSolPrice()
]);
```

---

## Setup and Run

### Clone the Repository

```bash
git clone https://github.com/Vaibhav-shRmma/solana-wallet-viewer.git
cd solana-wallet-viewer
```

---

### Run Locally

This is a static frontend project and requires a local server.

#### Option 1: Using VS Code Live Server

* Install the Live Server extension
* Right-click `index.html` and select "Open with Live Server"

#### Option 2: Using Python

```bash
python -m http.server 3000
```

Open in browser:

```
http://localhost:3000
```

---

## RPC Configuration

The application allows switching between networks dynamically:

* Mainnet
* Devnet
* Testnet

RPC endpoint can also be updated programmatically:

```javascript
setRpcUrl('https://api.mainnet-beta.solana.com')
```

---

## Notes

* Token metadata (names, logos) is not resolved
* Results depend on the availability and reliability of public RPC endpoints
* Designed for learning and demonstration of Solana RPC interactions

---

## License

MIT License
