import { create } from 'zustand';

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

export interface ExchangeRate {
  from: string;
  to: string;
  rate: number;
  timestamp: Date;
}

export interface CurrencyConversion {
  id: string;
  from: Currency;
  to: Currency;
  amount: number;
  result: number;
  rate: number;
  timestamp: Date;
}

export interface CurrencyState {
  // Available currencies
  currencies: Currency[];
  
  // Current selection
  fromCurrency: Currency;
  toCurrency: Currency;
  amount: string;
  result: string;
  
  // Exchange rates
  exchangeRates: Record<string, number>;
  lastUpdated: Date | null;
  isLoading: boolean;
  error: string | null;
  
  // Conversion history
  conversions: CurrencyConversion[];
  favorites: string[]; // currency pair codes like "USD-EUR"
  
  // Actions
  setFromCurrency: (currency: Currency) => void;
  setToCurrency: (currency: Currency) => void;
  setAmount: (amount: string) => void;
  swapCurrencies: () => void;
  
  // Exchange rate functions
  fetchExchangeRates: () => Promise<void>;
  getExchangeRate: (from: string, to: string) => number;
  
  // Conversion functions
  convert: () => void;
  addToFavorites: (pair: string) => void;
  removeFromFavorites: (pair: string) => void;
  clearConversions: () => void;
}

// Popular currencies with their symbols and flags
const DEFAULT_CURRENCIES: Currency[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr', flag: '🇨🇭' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳' },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', flag: '🇸🇪' },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', flag: '🇳🇿' },
  { code: 'MXN', name: 'Mexican Peso', symbol: '$', flag: '🇲🇽' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬' },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', flag: '🇭🇰' },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', flag: '🇳🇴' },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', flag: '🇰🇷' },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺', flag: '🇹🇷' },
  { code: 'RUB', name: 'Russian Ruble', symbol: '₽', flag: '🇷🇺' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', flag: '🇧🇷' },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', flag: '🇿🇦' }
];

export const useCurrencyStore = create<CurrencyState>((set, get) => ({
  // Initial state
  currencies: DEFAULT_CURRENCIES,
  fromCurrency: DEFAULT_CURRENCIES[0], // USD
  toCurrency: DEFAULT_CURRENCIES[1], // EUR
  amount: '1',
  result: '0',
  exchangeRates: {},
  lastUpdated: null,
  isLoading: false,
  error: null,
  conversions: [],
  favorites: [],
  
  // Basic setters
  setFromCurrency: (currency) => {
    set({ fromCurrency: currency });
    get().convert();
  },
  
  setToCurrency: (currency) => {
    set({ toCurrency: currency });
    get().convert();
  },
  
  setAmount: (amount) => {
    set({ amount });
    get().convert();
  },
  
  swapCurrencies: () => {
    const { fromCurrency, toCurrency } = get();
    set({ 
      fromCurrency: toCurrency, 
      toCurrency: fromCurrency 
    });
    get().convert();
  },
  
  // Exchange rate functions
  fetchExchangeRates: async () => {
    set({ isLoading: true, error: null });
    
    try {
      // Using a free API service (exchangerate-api.com)
      // In production, you might want to use a more reliable service
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      
      if (!response.ok) {
        throw new Error('Failed to fetch exchange rates');
      }
      
      const data = await response.json();
      
      set({
        exchangeRates: data.rates,
        lastUpdated: new Date(),
        isLoading: false,
        error: null
      });
      
      // Convert after fetching new rates
      get().convert();
    } catch (error) {
      // Fallback to mock data if API fails
      const mockRates = {
        USD: 1,
        EUR: 0.85,
        GBP: 0.73,
        JPY: 110.0,
        AUD: 1.35,
        CAD: 1.25,
        CHF: 0.92,
        CNY: 6.45,
        SEK: 8.5,
        NZD: 1.42,
        MXN: 20.0,
        SGD: 1.35,
        HKD: 7.8,
        NOK: 8.8,
        KRW: 1180.0,
        TRY: 8.5,
        RUB: 75.0,
        INR: 74.0,
        BRL: 5.2,
        ZAR: 14.5
      };
      
      set({
        exchangeRates: mockRates,
        lastUpdated: new Date(),
        isLoading: false,
        error: 'Using offline rates - connect to internet for live rates'
      });
      
      get().convert();
    }
  },
  
  getExchangeRate: (from, to) => {
    const { exchangeRates } = get();
    
    if (from === to) return 1;
    
    // Convert through USD if direct rate not available
    const fromRate = exchangeRates[from] || 1;
    const toRate = exchangeRates[to] || 1;
    
    return toRate / fromRate;
  },
  
  // Conversion functions
  convert: () => {
    const { amount, fromCurrency, toCurrency, getExchangeRate } = get();
    const numAmount = parseFloat(amount);
    
    if (isNaN(numAmount) || numAmount < 0) {
      set({ result: '0' });
      return;
    }
    
    const rate = getExchangeRate(fromCurrency.code, toCurrency.code);
    const convertedAmount = numAmount * rate;
    
    set({ result: convertedAmount.toFixed(4) });
  },
  
  addToFavorites: (pair) => set((state) => ({
    favorites: [...state.favorites, pair]
  })),
  
  removeFromFavorites: (pair) => set((state) => ({
    favorites: state.favorites.filter(f => f !== pair)
  })),
  
  clearConversions: () => set({ conversions: [] })
}));