let _rpcUrl = 'https://api.mainnet-beta.solana.com';

export function setRpcUrl(url) {
  _rpcUrl = url;
}

async function call(method, params = []){
  const response = await fetch(_rpcUrl, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method,
      params
    }),
  });
  const json = await response.json();
  if(json.error) throw new Error(json.error.message);
  return json.result;
}

//get us sol balance in lamports
export async function getBalance(publicKey){
  const result = await call('getBalance', [publicKey, {commitment: 'finalized'}]);
  return result.value;
}

//get us all spl tokens owned by given wallet
export async function getTokenAccounts(publicKey) {
  const SPL_TOKEN_PROGRAM = 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA';
  const result = await call('getTokenAccountsByOwner', [
    publicKey,
    { programId: SPL_TOKEN_PROGRAM },
    { encoding: 'jsonParsed' },
  ]);
  return result?.value ?? [];
}