export function lamportsToSol(lamports){
  return lamports / 1e9;
}

export function formatSol(sol){
  return sol.toLocaleString(undefined, {maximumFractionDigits: 6});
}

export function formatUsd(usd){
  return usd.toLocaleString('en-US', {style: 'currency', currency: 'USD'});
}

export function shortenAddress(addr){
  return `${addr.slice(0, 8)}...${addr.slice(-8)}`;
}

export function isValidPublicKey(value){
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value);
}