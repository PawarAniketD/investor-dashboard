import { MOCK_DEALS } from "../data/mockDeals";

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const dealService = {
  
  async getDeals({ filters = {}, sort = "roiDesc", page = 1, pageSize = 8 } = {}) {
    await delay(500); // pretend this is a real network request

    let result = [...MOCK_DEALS];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter((d) => d.company.toLowerCase().includes(q));
    }
    if (filters.industry && filters.industry !== "All") {
      result = result.filter((d) => d.industry === filters.industry);
    }
    if (filters.risk && filters.risk !== "All") {
      result = result.filter((d) => d.risk === filters.risk);
    }

    if (sort === "roiDesc") result.sort((a, b) => b.roi - a.roi);
    if (sort === "roiAsc") result.sort((a, b) => a.roi - b.roi);
    if (sort === "amountDesc") result.sort((a, b) => b.amountRequired - a.amountRequired);

    const total = result.length;
    const start = (page - 1) * pageSize;
    const pageItems = result.slice(start, start + pageSize);

    return { items: pageItems, total };
  },

  async getDealById(id) {
    await delay(300);
    const deal = MOCK_DEALS.find((d) => d.id === Number(id));
    if (!deal) throw new Error("Deal not found");
    return deal;
  },
};
