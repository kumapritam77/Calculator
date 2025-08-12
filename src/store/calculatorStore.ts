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
  
  inputOperation: (nextOperation) => {
    const { display, operation, previousResult, waitingForOperand } = get();
    const inputValue = parseFloat(display);
    
    if (previousResult === '') {
      set({
        previousResult: display,
        waitingForOperand: true,
        operation: nextOperation
      });
    } else if (operation && !waitingForOperand) {
      const currentResult = parseFloat(previousResult);
      const newResult = calculate(currentResult, inputValue, operation);
      
      set({
        display: String(newResult),
        previousResult: String(newResult),
        waitingForOperand: true,
        operation: nextOperation
      });
    } else {
      set({
        operation: nextOperation,
        waitingForOperand: true
      });
    }
  },
  
  calculate: () => {
    const { display, operation, previousResult } = get();
    const inputValue = parseFloat(display);
    const currentResult = parseFloat(previousResult);
    
    if (operation && previousResult !== '') {
      const newResult = calculate(currentResult, inputValue, operation);
      const expression = `${previousResult} ${operation} ${display}`;
      
      // Add to history
      get().addToHistory({
        expression,
        result: String(newResult),
        type: 'basic'
      });
      
      set({
        display: String(newResult),
        previousResult: '',
        operation: null,
        waitingForOperand: true
      });
    }
  },
  
  clear: () => set({
    display: '0',
    previousResult: '',
    operation: null,
    waitingForOperand: false
  }),
  
  clearEntry: () => set({ display: '0' })
}));

// Helper function for calculations
function calculate(firstOperand: number, secondOperand: number, operation: string): number {
  switch (operation) {
    case '+':
      return firstOperand + secondOperand;
    case '-':
      return firstOperand - secondOperand;
    case '×':
    case '*':
      return firstOperand * secondOperand;
    case '÷':
    case '/':
      return firstOperand / secondOperand;
    case '=':
      return secondOperand;
    default:
      return secondOperand;
  }
}