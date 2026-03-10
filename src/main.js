import { setRpcUrl, getBalance, getTokenAccounts} from './api/rpc.js';
import { getSolPrice } from './api/price.js';
import { isValidPublicKey , lamportsToSol, shortenAddress} from './utils/format.js';
import { renderBalanceCard} from './components/balanceCard.js';
import { renderTokenList } from './components/tokenList.js';

let currentAddress = '';

const addrInput = document.getElementById('addr-input');
const fetchBtn = document.getElementById('fetch-btn');
const errorEl = document.getElementById('error');
const resultsEl = document.getElementById('results');
const copyBtn = document.getElementById('copy-btn');

document.querySelectorAll('.net-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.net-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    setRpcUrl(btn.dataset.rpc);
    resultsEl.hidden = true;
  });
});


fetchBtn.addEventListener('click', lookup);
addrInput.addEventListener('keydown', e => {if (e.key === 'Enter') lookup();});

async function lookup() {
  const address = addrInput.value.trim();

  errorEl.hidden = true;
  resultsEl.hidden = true;

  if (!address){showError('Please enter a wallet address'); return;}
  if (!isValidPublicKey(address)){showError('That dosent look like a valid solana address'); return;}

  fetchBtn.disabled = true;
  fetchBtn.textContent = 'Loading...';

  try{
    currentAddress = address;
    const [lamports, tokenAccounts, solPrice] = await Promise.all([
      getBalance(address),
      getTokenAccounts(address),
      getSolPrice(),
    ]);

    const sol = lamportsToSol(lamports);

    renderBalanceCard({ sol, solPrice });
    renderTokenList(tokenAccounts);

    document.getElementById('addr-display').textContent = shortenAddress(address);
    document.getElementById('lamports').textContent = lamports.toLocaleString();
    document.getElementById('token-count').textContent = tokenAccounts.length;

    resultsEl.hidden = false;
  } catch (err) {
    showError(err.message || ' something went wrong , try again');
  } finally {
    fetchBtn.disabled = false;
    fetchBtn.textContent = 'Look up';
  }
}

copyBtn.addEventListener('click', async () => {
  if (!currentAddress) return;
  await navigator.clipboard.writeText(currentAddress);
  copyBtn.textContent = 'Copied!';
  setTimeout(() => {copyBtn.textContent = 'Copy Address';}, 2000);
});

function showError(msg) {
  errorEl.textContent = msg;
  errorEl.hidden = false;
}