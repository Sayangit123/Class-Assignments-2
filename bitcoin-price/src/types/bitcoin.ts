export interface BitcoinPriceResponse {
  bitcoin: {
    usd: number;
    last_updated_at?: number;
  };
}