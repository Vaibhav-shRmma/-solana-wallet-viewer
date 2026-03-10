export async function getSolPrice(){
  try{
    const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd');
    const data = await response.json();
    return data?.solana?.usd ?? 0;
  } catch {
    return 0;
  }
}