import React, { useState, useEffect } from 'react';
import { Delete, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { useCalculatorStore } from '@/store/calculatorStore';
import { cn } from '@/lib/utils';

export default function Calculator() {
  const {
    display,
    previousResult,
    operation,
    memory,
    inputNumber,
    inputOperation,
    inputParenthesis,
    calculate,
    clear,
    clearEntry,
    memoryAdd,
    memorySubtract,
    memoryRecall,
    memoryClear,
    addToHistory
  } = useCalculatorStore();

  const [showScientific, setShowScientific] = useState(false);
  const [angleMode, setAngleMode] = useState<'deg' | 'rad'>('deg');

  // Keyboard support
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const { key } = event;
      
      // Prevent default for calculator keys
      if (/[0-9+\-*/=.()]/.test(key) || key === 'Enter' || key === 'Escape' || key === 'Backspace') {
        event.preventDefault();
      }
      
      // Number keys
      if (/[0-9.]/.test(key)) {
        inputNumber(key);
      }
      // Operation keys
      else if (key === '+') inputOperation('+');
      else if (key === '-') inputOperation('-');
      else if (key === '*') inputOperation('×');
      else if (key === '/') inputOperation('÷');
      else if (key === 'Enter' || key === '=') calculate();
      else if (key === 'Escape') clear();
      else if (key === 'Backspace') clearEntry();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [inputNumber, inputOperation, calculate, clear, clearEntry]);

  const handleScientificFunction = (func: string) => {
    const currentValue = parseFloat(display);
    let result: number;
    let expression: string;

    switch (func) {
      case 'sin':
        result = angleMode === 'deg' ? Math.sin(currentValue * Math.PI / 180) : Math.sin(currentValue);
        expression = `sin(${display}${angleMode === 'deg' ? '°' : ''})`;
        break;
      case 'cos':
        result = angleMode === 'deg' ? Math.cos(currentValue * Math.PI / 180) : Math.cos(currentValue);
        expression = `cos(${display}${angleMode === 'deg' ? '°' : ''})`;
        break;
      case 'tan':
        result = angleMode === 'deg' ? Math.tan(currentValue * Math.PI / 180) : Math.tan(currentValue);
        expression = `tan(${display}${angleMode === 'deg' ? '°' : ''})`;
        break;
      case 'log':
        result = Math.log10(currentValue);
        expression = `log(${display})`;
        break;
      case 'ln':
        result = Math.log(currentValue);
        expression = `ln(${display})`;
        break;
      case 'sqrt':
        result = Math.sqrt(currentValue);
        expression = `√(${display})`;
        break;
      case 'square':
        result = currentValue * currentValue;
        expression = `(${display})²`;
        break;
      case 'cube':
        result = currentValue * currentValue * currentValue;
        expression = `(${display})³`;
        break;
      case 'factorial':
        result = factorial(Math.floor(currentValue));
        expression = `${Math.floor(currentValue)}!`;
        break;
      case 'reciprocal':
        result = 1 / currentValue;
        expression = `1/(${display})`;
        break;
      case 'exp':
        result = Math.exp(currentValue);
        expression = `e^(${display})`;
        break;
      case 'pi':
        result = Math.PI;
        expression = 'π';
        break;
      case 'e':
        result = Math.E;
        expression = 'e';
        break;
      default:
        return;
    }

    // Add to history
    addToHistory({
      expression,
      result: result.toString(),
      type: 'scientific'
    });

    useCalculatorStore.setState({ 
      display: result.toString(),
      waitingForOperand: true 
    });
  };

  const factorial = (n: number): number => {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  const ButtonGrid = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <div className={cn('grid gap-2', className)}>
      {children}
    </div>
  );

  const Button = ({ 
    children, 
    onClick, 
    className = '', 
    variant = 'default' 
  }: { 
    children: React.ReactNode; 
    onClick: () => void; 
    className?: string;
    variant?: 'default' | 'operation' | 'equals' | 'clear' | 'memory' | 'scientific';
  }) => {
    const baseClasses = 'h-12 rounded-lg font-semibold transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 border border-slate-300 dark:border-transparent';
    
    const variants = {
      default: 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-600',
      operation: 'bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700',
      equals: 'bg-green-500 text-white hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700',
      clear: 'bg-red-500 text-white hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700',
      memory: 'bg-purple-500 text-white hover:bg-purple-600 dark:bg-purple-600 dark:hover:bg-purple-700',
      scientific: 'bg-orange-500 text-white hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-700 text-sm'
    };

    return (
      <button
        onClick={onClick}
        className={cn(baseClasses, variants[variant], className)}
      >
        {children}
      </button>
    );
  };

  return (
    <div className="p-6">
      {/* Display */}
      <div className="mb-6">
        <div className="bg-slate-900 dark:bg-slate-800 rounded-lg p-4 text-right">
          {/* Previous calculation */}
          {previousResult && operation && (
            <div className="text-slate-400 text-sm mb-1">
              {previousResult} {operation}
            </div>
          )}
          
          {/* Current display */}
          <div className="text-white text-3xl font-mono font-bold break-all">
            {display}
          </div>
          
          {/* Memory indicator */}
          {memory !== 0 && (
            <div className="text-blue-400 text-xs mt-1">
              M: {memory}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Basic Calculator */}
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Basic Calculator
          </h3>
          
          {/* Memory and Clear Row */}
          <ButtonGrid className="grid-cols-6 mb-2">
            <Button variant="memory" onClick={() => memoryClear()}>MC</Button>
            <Button variant="memory" onClick={() => memoryRecall() && inputNumber(memoryRecall().toString())}>MR</Button>
            <Button variant="memory" onClick={() => memoryAdd(parseFloat(display))}>M+</Button>
            <Button variant="memory" onClick={() => memorySubtract(parseFloat(display))}>M-</Button>
            <Button variant="clear" onClick={clearEntry} className="flex items-center justify-center">
              <Delete className="w-4 h-4" />
            </Button>
            <Button variant="clear" onClick={clear} className="flex items-center justify-center">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </ButtonGrid>

          {/* Main Calculator Grid */}
          <ButtonGrid className="grid-cols-4">
            {/* Row 1 */}
            <Button onClick={() => inputNumber('7')}>7</Button>
            <Button onClick={() => inputNumber('8')}>8</Button>
            <Button onClick={() => inputNumber('9')}>9</Button>
            <Button variant="operation" onClick={() => inputOperation('÷')}>÷</Button>
            
            {/* Row 2 */}
            <Button onClick={() => inputNumber('4')}>4</Button>
            <Button onClick={() => inputNumber('5')}>5</Button>
            <Button onClick={() => inputNumber('6')}>6</Button>
            <Button variant="operation" onClick={() => inputOperation('×')}>×</Button>
            
            {/* Row 3 */}
            <Button onClick={() => inputNumber('1')}>1</Button>
            <Button onClick={() => inputNumber('2')}>2</Button>
            <Button onClick={() => inputNumber('3')}>3</Button>
            <Button variant="operation" onClick={() => inputOperation('-')}>-</Button>
            
            {/* Row 4 */}
            <Button onClick={() => inputNumber('0')} className="col-span-2">0</Button>
            <Button onClick={() => inputNumber('.')}>.</Button>
            <Button variant="operation" onClick={() => inputOperation('+')}>+</Button>
            
            {/* Row 5 */}
            <Button variant="equals" onClick={calculate} className="col-span-4">=</Button>
          </ButtonGrid>
        </div>

        {/* Scientific Calculator */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Scientific Functions
            </h3>
            <button
              onClick={() => setShowScientific(!showScientific)}
              className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
            >
              <span className="text-sm">{showScientific ? 'Hide' : 'Show'}</span>
              {showScientific ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {showScientific && (
            <div className="space-y-4">
              {/* Angle Mode Toggle */}
              <div className="flex space-x-2">
                <button
                  onClick={() => setAngleMode('deg')}
                  className={cn(
                    'px-3 py-1 rounded text-sm font-medium transition-colors',
                    angleMode === 'deg'
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  )}
                >
                  DEG
                </button>
                <button
                  onClick={() => setAngleMode('rad')}
                  className={cn(
                    'px-3 py-1 rounded text-sm font-medium transition-colors',
                    angleMode === 'rad'
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  )}
                >
                  RAD
                </button>
              </div>

              {/* Scientific Functions Grid */}
              <ButtonGrid className="grid-cols-4">
                {/* Trigonometric Functions */}
                <Button variant="scientific" onClick={() => handleScientificFunction('sin')}>sin</Button>
                <Button variant="scientific" onClick={() => handleScientificFunction('cos')}>cos</Button>
                <Button variant="scientific" onClick={() => handleScientificFunction('tan')}>tan</Button>
                <Button variant="scientific" onClick={() => handleScientificFunction('log')}>log</Button>
                
                {/* Logarithmic and Exponential */}
                <Button variant="scientific" onClick={() => handleScientificFunction('ln')}>ln</Button>
                <Button variant="scientific" onClick={() => handleScientificFunction('exp')}>e^x</Button>
                <Button variant="scientific" onClick={() => handleScientificFunction('sqrt')}>√</Button>
                <Button variant="scientific" onClick={() => handleScientificFunction('square')}>x²</Button>
                
                {/* Power and Special Functions */}
                <Button variant="scientific" onClick={() => handleScientificFunction('cube')}>x³</Button>
                <Button variant="scientific" onClick={() => handleScientificFunction('reciprocal')}>1/x</Button>
                <Button variant="scientific" onClick={() => handleScientificFunction('factorial')}>x!</Button>
                <Button variant="scientific" onClick={() => handleScientificFunction('pi')}>π</Button>
                
                {/* Constants */}
                <Button variant="scientific" onClick={() => handleScientificFunction('e')}>e</Button>
                <Button variant="scientific" onClick={() => inputParenthesis('(')}>(</Button>
                <Button variant="scientific" onClick={() => inputParenthesis(')')}>)</Button>
                <div className="col-span-1"></div>
              </ButtonGrid>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}