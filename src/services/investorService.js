import { MOCK_INVESTORS } from "../data/mockInvestors";

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const investorService = {
  async getInvestors() {
    await delay(400);
    return MOCK_INVESTORS;
  },
};
