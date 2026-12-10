import { getStocks, createStock } from '$lib/api/stocks';
import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';


interface Stocks {
  ticker_symbol: string;
  price: string;
  shares: string;
  company_name: string;
}


export const load = async () => {
  const listStocks = await getStocks();
  let stocks: Array<Stocks> = [];

  listStocks.forEach((stock) =>
    stocks.push({
         ticker_symbol: stock.ticker_symbol,
         price: stock.close_price.toFixed(2).toString(),
         shares: '100',
         company_name: stock.company_name
       }));
  return {stocks: stocks};
  }


export const actions: Actions = {
  // Used by ModalDialog component
  stockCreate: async ({ request }) => {
    const data = await request.formData();
    const tickerSymbol = String(data.get('ticker_symbol'))

    if (!tickerSymbol) {
      return fail(400, { tickerSymbol, missing: true });
    }

    await createStock(tickerSymbol);

    return { tickerSymbol, success: true };
  },

  // stockDate: async ({ request }) => {
  //   const data = await request.formData();
  // }
} satisfies Actions;
