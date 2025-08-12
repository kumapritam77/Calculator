import React, { useEffect, useState } from 'react';
import { ArrowUpDown, RefreshCw, Star, Clock } from 'lucide-react';
import { useCurrencyStore } from '@/store/currencyStore';
import { cn } from '@/lib/utils';

export default function CurrencyConverter() {
  const {
    currencies,
    fromCurrency,
    toCurrency,
    amount,
    result,
    exchangeRates,
    lastUpdated,
    isLoading,
    error,
    favorites,
    setFromCurrency,
    setToCurrency,
    setAmount,
    swapCurrencies,
    fetchExchangeRates,
    getExchangeRate,
    addToFavorites,
    removeFromFavorites
  } = useCurrencyStore();

  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');

  // Fetch exchange rates on component mount
  useEffect(() => {
    fetchExchangeRates();
  }, [fetchExchangeRates]);

  // Auto-refresh rates every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      fetchExchangeRates();
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(interval);
  }, [fetchExchangeRates]);

  const filteredFromCurrencies = currencies.filter(currency =>
    currency.name.toLowerCase().includes(searchFrom.toLowerCase()) ||
    currency.code.toLowerCase().includes(searchFrom.toLowerCase())
  );

  const filteredToCurrencies = currencies.filter(currency =>
    currency.name.toLowerCase().includes(searchTo.toLowerCase()) ||
    currency.code.toLowerCase().includes(searchTo.toLowerCase())
  );

  const currentRate = getExchangeRate(fromCurrency.code, toCurrency.code);
  const pairCode = `${fromCurrency.code}-${toCurrency.code}`;
  const isFavorite = favorites.includes(pairCode);

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      removeFromFavorites(pairCode);
    } else {
      addToFavorites(pairCode);
    }
  };

  const CurrencyDropdown = ({
    isOpen,
    onToggle,
    selectedCurrency,
    onSelect,
    currencies: currencyList,
    searchValue,
    onSearchChange,
    placeholder
  }: {
    isOpen: boolean;
    onToggle: () => void;
    selectedCurrency: typeof fromCurrency;
    onSelect: (currency: typeof fromCurrency) => void;
    currencies: typeof currencies;
    searchValue: string;
    onSearchChange: (value: string) => void;
    placeholder: string;
  }) => (
    <div className="relative">
      <button
        onClick={onToggle}
        className="w-full p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-200 text-left"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{selectedCurrency.flag}</span>
            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                {selectedCurrency.code}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                {selectedCurrency.name}
              </div>
            </div>
          </div>
          <div className="text-lg font-mono text-slate-600 dark:text-slate-300">
            {selectedCurrency.symbol}
          </div>
        </div>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 shadow-lg z-50 max-h-80 overflow-hidden">
          <div className="p-3 border-b border-slate-200 dark:border-slate-700">
            <input
              type="text"
              placeholder={placeholder}
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-slate-100"
              autoFocus
            />
          </div>
          <div className="overflow-y-auto max-h-60">
            {currencyList.map((currency) => (
              <button
                key={currency.code}
                onClick={() => {
                  onSelect(currency);
                  onToggle();
                  onSearchChange('');
                }}
                className="w-full p-3 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-200 text-left border-b border-slate-100 dark:border-slate-700 last:border-b-0"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{currency.flag}</span>
                  <div className="flex-1">
                    <div className="font-medium text-slate-900 dark:text-slate-100">
                      {currency.code}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      {currency.name}
                    </div>
                  </div>
                  <div className="text-slate-600 dark:text-slate-300">
                    {currency.symbol}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Currency Converter
          </h2>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleFavoriteToggle}
              className={cn(
                'p-2 rounded-lg transition-colors duration-200',
                isFavorite
                  ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              )}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star className={cn('w-5 h-5', isFavorite && 'fill-current')} />
            </button>
            <button
              onClick={fetchExchangeRates}
              disabled={isLoading}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white rounded-lg transition-colors duration-200"
            >
              <RefreshCw className={cn('w-4 h-4', isLoading && 'animate-spin')} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <p className="text-yellow-800 dark:text-yellow-200 text-sm">{error}</p>
          </div>
        )}

        {/* Last Updated */}
        {lastUpdated && (
          <div className="mb-6 flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
            <Clock className="w-4 h-4" />
            <span>Last updated: {lastUpdated.toLocaleString()}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* From Currency */}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              From
            </label>
            <CurrencyDropdown
              isOpen={showFromDropdown}
              onToggle={() => {
                setShowFromDropdown(!showFromDropdown);
                setShowToDropdown(false);
              }}
              selectedCurrency={fromCurrency}
              onSelect={setFromCurrency}
              currencies={filteredFromCurrencies}
              searchValue={searchFrom}
              onSearchChange={setSearchFrom}
              placeholder="Search currencies..."
            />
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full p-4 text-2xl font-mono bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-slate-100"
            />
          </div>

          {/* Swap Button */}
          <div className="lg:hidden flex justify-center">
            <button
              onClick={swapCurrencies}
              className="p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors duration-200"
            >
              <ArrowUpDown className="w-5 h-5" />
            </button>
          </div>

          {/* To Currency */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                To
              </label>
              <button
                onClick={swapCurrencies}
                className="hidden lg:flex items-center space-x-1 p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200"
              >
                <ArrowUpDown className="w-4 h-4" />
                <span className="text-sm">Swap</span>
              </button>
            </div>
            <CurrencyDropdown
              isOpen={showToDropdown}
              onToggle={() => {
                setShowToDropdown(!showToDropdown);
                setShowFromDropdown(false);
              }}
              selectedCurrency={toCurrency}
              onSelect={setToCurrency}
              currencies={filteredToCurrencies}
              searchValue={searchTo}
              onSearchChange={setSearchTo}
              placeholder="Search currencies..."
            />
            <div className="p-4 text-2xl font-mono bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200">
              {toCurrency.symbol}{result}
            </div>
          </div>
        </div>

        {/* Exchange Rate Info */}
        <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
          <div className="text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Exchange Rate
            </p>
            <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              1 {fromCurrency.code} = {currentRate.toFixed(6)} {toCurrency.code}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              1 {toCurrency.code} = {(1 / currentRate).toFixed(6)} {fromCurrency.code}
            </p>
          </div>
        </div>

        {/* Favorite Pairs */}
        {favorites.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
              Favorite Pairs
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {favorites.map((pair) => {
                const [fromCode, toCode] = pair.split('-');
                const fromCurr = currencies.find(c => c.code === fromCode);
                const toCurr = currencies.find(c => c.code === toCode);
                const rate = getExchangeRate(fromCode, toCode);
                
                if (!fromCurr || !toCurr) return null;
                
                return (
                  <button
                    key={pair}
                    onClick={() => {
                      setFromCurrency(fromCurr);
                      setToCurrency(toCurr);
                    }}
                    className="p-3 bg-white dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-200 text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span>{fromCurr.flag}</span>
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {fromCode}
                        </span>
                        <ArrowUpDown className="w-3 h-3 text-slate-400" />
                        <span>{toCurr.flag}</span>
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {toCode}
                        </span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromFavorites(pair);
                        }}
                        className="text-yellow-500 hover:text-yellow-600"
                      >
                        <Star className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      1 {fromCode} = {rate.toFixed(4)} {toCode}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}