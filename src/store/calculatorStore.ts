import { create } from 'zustand';

export interface CalculationHistory {
  id: string;
  expression: string;
  result: string;
  timestamp: Date;
  type: 'basic' | 'scientific' | 'currency' | 'unit';
  saved?: boolean;
  label?: string;
}

export interface CalculatorState {
  // Display
  display: string;
  previousResult: string;
  operation: string | null;
  waitingForOperand: boolean;
  
  // Memory
  memory: number;
  
  // History
  history: CalculationHistory[];
  
  // Settings
  decimalPlaces: number;
  scientificNotation: boolean;
  
  // Actions
  setDisplay: (value: string) => void;
  setPreviousResult: (value: string) => void;
  setOperation: (op: string | null) => void;
  setWaitingForOperand: (waiting: boolean) => void;
  
  // Memory functions
  memoryAdd: (value: number) => void;
  memorySubtract: (value: number) => void;
  memoryRecall: () => number;
  memoryClear: () => void;
  
  // History functions
  addToHistory: (calculation: Omit<CalculationHistory, 'id' | 'timestamp'>) => void;
  clearHistory: () => void;
  toggleSaveCalculation: (id: string, label?: string) => void;
  exportHistory: () => string;
  
  // Settings
  setDecimalPlaces: (places: number) => void;
  setScientificNotation: (enabled: boolean) => void;
  
  // Calculator operations
  inputNumber: (num: string) => void;
  inputParenthesis: (p: string) => void;
  inputOperation: (nextOperation: string) => void;
  calculate: () => void;
  clear: () => void;
  clearEntry: () => void;
}

export const useCalculatorStore = create<CalculatorState>((set, get) => ({
  // Initial state
  display: '0',
  previousResult: '',
  operation: null,
  waitingForOperand: false,
  memory: 0,
  history: [],
  decimalPlaces: 10,
  scientificNotation: false,
  
  // Basic setters
  setDisplay: (value) => set({ display: value }),
  setPreviousResult: (value) => set({ previousResult: value }),
  setOperation: (op) => set({ operation: op }),
  setWaitingForOperand: (waiting) => set({ waitingForOperand: waiting }),
  
  // Memory functions
  memoryAdd: (value) => set((state) => ({ memory: state.memory + value })),
  memorySubtract: (value) => set((state) => ({ memory: state.memory - value })),
  memoryRecall: () => get().memory,
  memoryClear: () => set({ memory: 0 }),
  
  // History functions
  addToHistory: (calculation) => set((state) => ({
    history: [{
      ...calculation,
      id: Date.now().toString(),
      timestamp: new Date()
    }, ...state.history]
  })),
  
  clearHistory: () => set({ history: [] }),
  
  toggleSaveCalculation: (id, label) => set((state) => ({
    history: state.history.map(calc => 
      calc.id === id 
        ? { ...calc, saved: !calc.saved, label: label || calc.label }
        : calc
    )
  })),
  
  exportHistory: () => {
    const { history } = get();
    const csvContent = [
      'Expression,Result,Type,Timestamp,Saved,Label',
      ...history.map(calc => 
        `"${calc.expression}","${calc.result}","${calc.type}","${calc.timestamp.toISOString()}","${calc.saved || false}","${calc.label || ''}"`
      )
    ].join('\n');
    return csvContent;
  },
  
  // Settings
  setDecimalPlaces: (places) => set({ decimalPlaces: places }),
  setScientificNotation: (enabled) => set({ scientificNotation: enabled }),
  
  // Calculator operations
  inputNumber: (num) => set((state) => {
    if (state.waitingForOperand) {
      return {
        display: num,
        waitingForOperand: false
      };
    }
    
    return {
      display: state.display === '0' ? num : state.display + num
    };
  }),

  inputParenthesis: (p) => set((state) => {
    if (state.waitingForOperand) {
        return {
            display: p,
            waitingForOperand: false,
        };
    }

    return {
        display: state.display === '0' ? p : state.display + p,
    };
  }),
  
  inputOperation: (op) => set((state) => {
    if (state.waitingForOperand && state.display !== '(') {
      return {
        ...state,
        display: state.previousResult + op,
        operation: op,
        waitingForOperand: false,
      };
    }

    const lastChar = state.display.slice(-1);
    if (['+', '-', '×', '÷'].includes(lastChar)) {
      return {
        ...state,
        display: state.display.slice(0, -1) + op,
        operation: op,
      };
    }

    return {
      ...state,
      display: state.display + op,
      operation: op,
      waitingForOperand: false,
    };
  }),
  
  calculate: () => {
    const { display } = get();
    try {
      const result = evaluate(display);
      get().addToHistory({
        expression: display,
        result: String(result),
        type: 'basic',
      });
      set({
        display: String(result),
        previousResult: String(result),
        operation: null,
        waitingForOperand: true,
      });
    } catch {
      set({ display: 'Error' });
    }
  },

  clear: () => set({
    display: '0',
    previousResult: '',
    operation: null,
    waitingForOperand: false,
  }),

  clearEntry: () => set({ display: '0' }),
}));

// Helper function for calculations
function evaluate(expression: string): number {
  // Replace '×' with '*' and '÷' with '/' for evaluation
  const sanitizedExpression = expression.replace(/×/g, '*').replace(/÷/g, '/');

  // This is a simple and unsafe evaluator. For a real-world application,
  // a proper parser and evaluator library should be used.
  try {
    return new Function(`return ${sanitizedExpression}`)();
  } catch (error) {
    console.error("Evaluation error:", error);
    return NaN;
  }
}