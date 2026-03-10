import { formatSol, formatUsd } from '../utils/format.js';

export function renderBalanceCard({ sol, solPrice }) {
  const section = document.getElementById('balance-section');

  // Only show USD if we got a price back
  const usdLine = solPrice > 0
    ? `<p class="usd">≈ ${formatUsd(sol * solPrice)} USD</p>`
    : '';

  section.innerHTML = `
    <p class="card-label">SOL Balance</p>
    <div>
      <span class="balance-num">${formatSol(sol)}</span>
      <span class="balance-unit">SOL</span>
    </div>
    ${usdLine}
  `;
}