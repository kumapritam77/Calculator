import { create } from 'zustand';

export interface Unit {
  code: string;
  name: string;
  symbol: string;
  toBase: number; // conversion factor to base unit
  fromBase?: (value: number) => number; // custom conversion from base (for temperature)
  toBaseCustom?: (value: number) => number; // custom conversion to base (for temperature)
}

export interface UnitCategory {
  id: string;
  name: string;
  icon: string;
  baseUnit: string;
  units: Unit[];
}

export interface UnitConversion {
  id: string;
  category: string;
  from: Unit;
  to: Unit;
  amount: number;
  result: number;
  timestamp: Date;
}

export interface UnitState {
  // Categories and units
  categories: UnitCategory[];
  activeCategory: string;
  
  // Current conversion
  fromUnit: Unit;
  toUnit: Unit;
  amount: string;
  result: string;
  
  // History
  conversions: UnitConversion[];
  
  // Actions
  setActiveCategory: (categoryId: string) => void;
  setFromUnit: (unit: Unit) => void;
  setToUnit: (unit: Unit) => void;
  setAmount: (amount: string) => void;
  swapUnits: () => void;
  convert: () => void;
  clearConversions: () => void;
}

// Unit definitions
const UNIT_CATEGORIES: UnitCategory[] = [
  {
    id: 'length',
    name: 'Length',
    icon: '📏',
    baseUnit: 'meter',
    units: [
      { code: 'm', name: 'Meter', symbol: 'm', toBase: 1 },
      { code: 'km', name: 'Kilometer', symbol: 'km', toBase: 1000 },
      { code: 'cm', name: 'Centimeter', symbol: 'cm', toBase: 0.01 },
      { code: 'mm', name: 'Millimeter', symbol: 'mm', toBase: 0.001 },
      { code: 'in', name: 'Inch', symbol: 'in', toBase: 0.0254 },
      { code: 'ft', name: 'Foot', symbol: 'ft', toBase: 0.3048 },
      { code: 'yd', name: 'Yard', symbol: 'yd', toBase: 0.9144 },
      { code: 'mi', name: 'Mile', symbol: 'mi', toBase: 1609.344 },
      { code: 'nmi', name: 'Nautical Mile', symbol: 'nmi', toBase: 1852 }
    ]
  },
  {
    id: 'weight',
    name: 'Weight',
    icon: '⚖️',
    baseUnit: 'kilogram',
    units: [
      { code: 'kg', name: 'Kilogram', symbol: 'kg', toBase: 1 },
      { code: 'g', name: 'Gram', symbol: 'g', toBase: 0.001 },
      { code: 'mg', name: 'Milligram', symbol: 'mg', toBase: 0.000001 },
      { code: 'lb', name: 'Pound', symbol: 'lb', toBase: 0.453592 },
      { code: 'oz', name: 'Ounce', symbol: 'oz', toBase: 0.0283495 },
      { code: 'st', name: 'Stone', symbol: 'st', toBase: 6.35029 },
      { code: 't', name: 'Metric Ton', symbol: 't', toBase: 1000 }
    ]
  },
  {
    id: 'temperature',
    name: 'Temperature',
    icon: '🌡️',
    baseUnit: 'celsius',
    units: [
      { 
        code: 'c', 
        name: 'Celsius', 
        symbol: '°C', 
        toBase: 1,
        fromBase: (c) => c,
        toBaseCustom: (c) => c
      },
      { 
        code: 'f', 
        name: 'Fahrenheit', 
        symbol: '°F', 
        toBase: 1,
        fromBase: (c) => (c * 9/5) + 32,
        toBaseCustom: (f) => (f - 32) * 5/9
      },
      { 
        code: 'k', 
        name: 'Kelvin', 
        symbol: 'K', 
        toBase: 1,
        fromBase: (c) => c + 273.15,
        toBaseCustom: (k) => k - 273.15
      }
    ]
  },
  {
    id: 'volume',
    name: 'Volume',
    icon: '🥤',
    baseUnit: 'liter',
    units: [
      { code: 'l', name: 'Liter', symbol: 'L', toBase: 1 },
      { code: 'ml', name: 'Milliliter', symbol: 'mL', toBase: 0.001 },
      { code: 'm3', name: 'Cubic Meter', symbol: 'm³', toBase: 1000 },
      { code: 'gal_us', name: 'US Gallon', symbol: 'gal', toBase: 3.78541 },
      { code: 'gal_uk', name: 'UK Gallon', symbol: 'gal', toBase: 4.54609 },
      { code: 'qt_us', name: 'US Quart', symbol: 'qt', toBase: 0.946353 },
      { code: 'pt_us', name: 'US Pint', symbol: 'pt', toBase: 0.473176 },
      { code: 'cup_us', name: 'US Cup', symbol: 'cup', toBase: 0.236588 },
      { code: 'fl_oz_us', name: 'US Fluid Ounce', symbol: 'fl oz', toBase: 0.0295735 },
      { code: 'tbsp', name: 'Tablespoon', symbol: 'tbsp', toBase: 0.0147868 },
      { code: 'tsp', name: 'Teaspoon', symbol: 'tsp', toBase: 0.00492892 }
    ]
  },
  {
    id: 'area',
    name: 'Area',
    icon: '📐',
    baseUnit: 'square_meter',
    units: [
      { code: 'm2', name: 'Square Meter', symbol: 'm²', toBase: 1 },
      { code: 'km2', name: 'Square Kilometer', symbol: 'km²', toBase: 1000000 },
      { code: 'cm2', name: 'Square Centimeter', symbol: 'cm²', toBase: 0.0001 },
      { code: 'mm2', name: 'Square Millimeter', symbol: 'mm²', toBase: 0.000001 },
      { code: 'in2', name: 'Square Inch', symbol: 'in²', toBase: 0.00064516 },
      { code: 'ft2', name: 'Square Foot', symbol: 'ft²', toBase: 0.092903 },
      { code: 'yd2', name: 'Square Yard', symbol: 'yd²', toBase: 0.836127 },
      { code: 'acre', name: 'Acre', symbol: 'acre', toBase: 4046.86 },
      { code: 'ha', name: 'Hectare', symbol: 'ha', toBase: 10000 }
    ]
  }
];

export const useUnitStore = create<UnitState>((set, get) => {
  const firstCategory = UNIT_CATEGORIES[0];
  const firstUnit = firstCategory.units[0];
  const secondUnit = firstCategory.units[1];
  
  return {
    // Initial state
    categories: UNIT_CATEGORIES,
    activeCategory: firstCategory.id,
    fromUnit: firstUnit,
    toUnit: secondUnit,
    amount: '1',
    result: '0',
    conversions: [],
    
    // Actions
    setActiveCategory: (categoryId) => {
      const category = UNIT_CATEGORIES.find(c => c.id === categoryId);
      if (category) {
        set({
          activeCategory: categoryId,
          fromUnit: category.units[0],
          toUnit: category.units[1]
        });
        get().convert();
      }
    },
    
    setFromUnit: (unit) => {
      set({ fromUnit: unit });
      get().convert();
    },
    
    setToUnit: (unit) => {
      set({ toUnit: unit });
      get().convert();
    },
    
    setAmount: (amount) => {
      set({ amount });
      get().convert();
    },
    
    swapUnits: () => {
      const { fromUnit, toUnit } = get();
      set({ fromUnit: toUnit, toUnit: fromUnit });
      get().convert();
    },
    
    convert: () => {
      const { amount, fromUnit, toUnit, activeCategory } = get();
      const numAmount = parseFloat(amount);
      
      if (isNaN(numAmount)) {
        set({ result: '0' });
        return;
      }
      
      let result: number;
      
      if (activeCategory === 'temperature') {
        // Special handling for temperature conversions
        if (fromUnit.code === toUnit.code) {
          result = numAmount;
        } else {
          // Convert to Celsius first, then to target unit
          const celsius = fromUnit.toBaseCustom ? fromUnit.toBaseCustom(numAmount) : numAmount;
          result = toUnit.fromBase ? toUnit.fromBase(celsius) : celsius;
        }
      } else {
        // Standard unit conversion through base unit
        if (fromUnit.code === toUnit.code) {
          result = numAmount;
        } else {
          const baseValue = numAmount * fromUnit.toBase;
          result = baseValue / toUnit.toBase;
        }
      }
      
      // Format result with appropriate precision
      const formattedResult = result < 0.001 && result > 0 
        ? result.toExponential(6)
        : result.toFixed(8).replace(/\.?0+$/, '');
      
      set({ result: formattedResult });
      
      // Add to conversion history
      const conversion: UnitConversion = {
        id: Date.now().toString(),
        category: activeCategory,
        from: fromUnit,
        to: toUnit,
        amount: numAmount,
        result: parseFloat(formattedResult),
        timestamp: new Date()
      };
      
      set((state) => ({
        conversions: [conversion, ...state.conversions.slice(0, 49)] // Keep last 50
      }));
    },
    
    clearConversions: () => set({ conversions: [] })
  };
});