import api from "./axiosInstance";
import { API_URLS } from "./api_url";
import type { BitcoinPriceResponse } from "../types/bitcoin";

export const getBitcoinPrice = async (): Promise<BitcoinPriceResponse> => {
  const response = await api.get<BitcoinPriceResponse>(API_URLS.BITCOIN_PRICE);
  return response.data;
};