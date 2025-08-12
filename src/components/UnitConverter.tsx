import React, { useState } from 'react';
import { ArrowUpDown, ChevronDown } from 'lucide-react';
import { useUnitStore } from '@/store/unitStore';
import { cn } from '@/lib/utils';

export default function UnitConverter() {
  const {
    categories,
    activeCategory,
    fromUnit,
    toUnit,
    amount,
    result,
    conversions,
    setActiveCategory,
    setFromUnit,
    setToUnit,
    setAmount,
    swapUnits,
    clearConversions
  } = useUnitStore();

  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);

  const currentCategory = categories.find(cat => cat.id === activeCategory);
  const availableUnits = currentCategory?.units || [];

  const UnitDropdown = ({
    isOpen,
    onToggle,
    selectedUnit,
    onSelect,
    units,
    label
  }: {
    isOpen: boolean;
    onToggle: () => void;
    selectedUnit: typeof fromUnit;
    onSelect: (unit: typeof fromUnit) => void;
    units: typeof availableUnits;
    label: string;
  }) => (
    <div className="relative">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
        {label}
      </label>
      <button
        onClick={onToggle}
        className="w-full p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-200 text-left"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold text-slate-900 dark:text-slate-100">
              {selectedUnit.name}
            </div>
            <div className="text-sm text-slate-500 dark:text-slate-400">
              {selectedUnit.symbol}
            </div>
          </div>
          <ChevronDown className={cn(
            'w-5 h-5 text-slate-400 transition-transform duration-200',
            isOpen && 'rotate-180'
          )} />
        </div>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 shadow-lg z-50 max-h-60 overflow-y-auto">
          {units.map((unit) => (
            <button
              key={unit.code}
              onClick={() => {
                onSelect(unit);
                onToggle();
              }}
              className={cn(
                'w-full p-3 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-200 text-left border-b border-slate-100 dark:border-slate-700 last:border-b-0',
                selectedUnit.code === unit.code && 'bg-blue-50 dark:bg-blue-900/30'
              )}
            >
              <div className="font-medium text-slate-900 dark:text-slate-100">
                {unit.name}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                {unit.symbol}
              </div>
            </button>
          ))}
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
            Unit Converter
          </h2>
          {conversions.length > 0 && (
            <button
              onClick={clearConversions}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200"
            >
              Clear History
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200',
                  activeCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                )}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* From Unit */}
          <div className="space-y-4">
            <UnitDropdown
              isOpen={showFromDropdown}
              onToggle={() => {
                setShowFromDropdown(!showFromDropdown);
                setShowToDropdown(false);
              }}
              selectedUnit={fromUnit}
              onSelect={setFromUnit}
              units={availableUnits}
              label="From"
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
              onClick={swapUnits}
              className="p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors duration-200"
            >
              <ArrowUpDown className="w-5 h-5" />
            </button>
          </div>

          {/* To Unit */}
          <div className="space-y-4">
            <div className="flex items-end justify-between">
              <UnitDropdown
                isOpen={showToDropdown}
                onToggle={() => {
                  setShowToDropdown(!showToDropdown);
                  setShowFromDropdown(false);
                }}
                selectedUnit={toUnit}
                onSelect={setToUnit}
                units={availableUnits}
                label="To"
              />
              <button
                onClick={swapUnits}
                className="hidden lg:flex items-center space-x-1 p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 mb-2"
              >
                <ArrowUpDown className="w-4 h-4" />
                <span className="text-sm">Swap</span>
              </button>
            </div>
            <div className="p-4 text-2xl font-mono bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200">
              {result} {toUnit.symbol}
            </div>
          </div>
        </div>

        {/* Conversion Formula */}
        <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
          <div className="text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              Conversion
            </p>
            <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {amount || '0'} {fromUnit.symbol} = {result} {toUnit.symbol}
            </p>
          </div>
        </div>

        {/* Quick Conversion Reference */}
        {currentCategory && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
              Quick Reference - {currentCategory.name}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {availableUnits.slice(0, 6).map((unit) => {
                // Calculate conversion from current fromUnit to this unit
                let convertedValue: string;
                const inputAmount = parseFloat(amount) || 1;
                
                if (activeCategory === 'temperature') {
                  if (fromUnit.code === unit.code) {
                    convertedValue = inputAmount.toString();
                  } else {
                    const celsius = fromUnit.toBaseCustom ? fromUnit.toBaseCustom(inputAmount) : inputAmount;
                    const result = unit.fromBase ? unit.fromBase(celsius) : celsius;
                    convertedValue = result.toFixed(4).replace(/\.?0+$/, '');
                  }
                } else {
                  if (fromUnit.code === unit.code) {
                    convertedValue = inputAmount.toString();
                  } else {
                    const baseValue = inputAmount * fromUnit.toBase;
                    const result = baseValue / unit.toBase;
                    convertedValue = result < 0.001 && result > 0 
                      ? result.toExponential(3)
                      : result.toFixed(6).replace(/\.?0+$/, '');
                  }
                }
                
                return (
                  <button
                    key={unit.code}
                    onClick={() => setToUnit(unit)}
                    className={cn(
                      'p-3 bg-white dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-200 text-left',
                      toUnit.code === unit.code && 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/30'
                    )}
                  >
                    <div className="font-medium text-slate-900 dark:text-slate-100">
                      {unit.name}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      {convertedValue} {unit.symbol}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Recent Conversions */}
        {conversions.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
              Recent Conversions
            </h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {conversions.slice(0, 10).map((conversion) => (
                <div
                  key={conversion.id}
                  className="p-3 bg-white dark:bg-slate-700 rounded-lg border border-slate-200 dark:border-slate-600"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-slate-500 dark:text-slate-400">
                        {categories.find(c => c.id === conversion.category)?.icon}
                      </span>
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {conversion.amount} {conversion.from.symbol}
                      </span>
                      <ArrowUpDown className="w-3 h-3 text-slate-400" />
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {conversion.result} {conversion.to.symbol}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400">
                      {conversion.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {conversion.from.name} → {conversion.to.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}