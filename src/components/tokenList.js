export function renderTokenList(tokenAccounts) {
  const container = document.getElementById('token-list');
  container.innerHTML = '';

  if (tokenAccounts.length === 0) {
    container.innerHTML = '<p class="empty">No tokens found</p>';
    return;
  }

  tokenAccounts.slice(0, 20).forEach((acct, i) => {
    const info = acct.account?.data?.parsed?.info;
    const mint = info?.mint ?? '—';
    const amount = parseFloat(info?.tokenAmount?.uiAmountString ?? '0').toLocaleString();

    const row = document.createElement('div');
    row.className = 'token-row';
    row.innerHTML = `
      <div>
        <p class="token-mint">${mint.slice(0, 6)}…${mint.slice(-4)}</p>
        <p class="token-sub">Token Account</p>
      </div>
      <span class="token-amt">${amount}</span>
    `;
    container.appendChild(row);
  });

  if (tokenAccounts.length > 20) {
    const p = document.createElement('p');
    p.className = 'empty';
    p.textContent = `+ ${tokenAccounts.length - 20} more`;
    container.appendChild(p);
  }
}