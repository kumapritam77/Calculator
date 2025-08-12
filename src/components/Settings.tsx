import React, { useState } from 'react';
import { Sun, Moon, Monitor, Save, RotateCcw, Keyboard, Info } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useCalculatorStore } from '@/store/calculatorStore';
import { cn } from '@/lib/utils';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const {
    decimalPlaces,
    scientificNotation,
    setDecimalPlaces,
    setScientificNotation
  } = useCalculatorStore();

  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [tempDecimalPlaces, setTempDecimalPlaces] = useState(decimalPlaces);
  const [tempScientificNotation, setTempScientificNotation] = useState(scientificNotation);

  const handleSaveSettings = () => {
    setDecimalPlaces(tempDecimalPlaces);
    setScientificNotation(tempScientificNotation);
  };

  const handleResetSettings = () => {
    setTempDecimalPlaces(10);
    setTempScientificNotation(false);
    setDecimalPlaces(10);
    setScientificNotation(false);
  };

  const keyboardShortcuts = [
    { category: 'Basic Operations', shortcuts: [
      { key: '0-9', description: 'Number input' },
      { key: '+', description: 'Addition' },
      { key: '-', description: 'Subtraction' },
      { key: '*', description: 'Multiplication' },
      { key: '/', description: 'Division' },
      { key: 'Enter or =', description: 'Calculate result' },
      { key: '.', description: 'Decimal point' },
    ]},
    { category: 'Control', shortcuts: [
      { key: 'Escape', description: 'Clear all (AC)' },
      { key: 'Backspace', description: 'Clear entry (CE)' },
      { key: 'Delete', description: 'Clear entry (CE)' },
    ]},
    { category: 'Memory Functions', shortcuts: [
      { key: 'Ctrl + M', description: 'Memory store' },
      { key: 'Ctrl + R', description: 'Memory recall' },
      { key: 'Ctrl + P', description: 'Memory plus' },
      { key: 'Ctrl + Q', description: 'Memory minus' },
      { key: 'Ctrl + L', description: 'Memory clear' },
    ]},
    { category: 'Navigation', shortcuts: [
      { key: 'Tab', description: 'Navigate between tabs' },
      { key: 'Ctrl + 1', description: 'Calculator tab' },
      { key: 'Ctrl + 2', description: 'Currency tab' },
      { key: 'Ctrl + 3', description: 'Units tab' },
      { key: 'Ctrl + 4', description: 'History tab' },
      { key: 'Ctrl + 5', description: 'Settings tab' },
    ]}
  ];

  const SettingCard = ({ title, description, children }: {
    title: string;
    description: string;
    children: React.ReactNode;
  }) => (
    <div className="p-6 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {description}
        </p>
      </div>
      {children}
    </div>
  );

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Settings
          </h2>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleSaveSettings}
              className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors duration-200"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
            <button
              onClick={handleResetSettings}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-lg transition-colors duration-200"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Theme Settings */}
          <SettingCard
            title="Appearance"
            description="Customize the visual appearance of the calculator"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                  Theme
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => {
                      if (theme !== 'light') toggleTheme();
                    }}
                    className={cn(
                      'flex flex-col items-center p-4 rounded-lg border-2 transition-all duration-200',
                      theme === 'light'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                    )}
                  >
                    <Sun className="w-6 h-6 text-yellow-500 mb-2" />
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      Light
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      if (theme !== 'dark') toggleTheme();
                    }}
                    className={cn(
                      'flex flex-col items-center p-4 rounded-lg border-2 transition-all duration-200',
                      theme === 'dark'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                    )}
                  >
                    <Moon className="w-6 h-6 text-blue-500 mb-2" />
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      Dark
                    </span>
                  </button>
                  <button
                    className="flex flex-col items-center p-4 rounded-lg border-2 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-200 opacity-50 cursor-not-allowed"
                    disabled
                  >
                    <Monitor className="w-6 h-6 text-slate-500 mb-2" />
                    <span className="text-sm font-medium text-slate-500">
                      Auto
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </SettingCard>

          {/* Calculation Settings */}
          <SettingCard
            title="Calculation Preferences"
            description="Configure how calculations are displayed and processed"
          >
            <div className="space-y-6">
              {/* Decimal Places */}
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Decimal Places
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="2"
                    max="15"
                    value={tempDecimalPlaces}
                    onChange={(e) => setTempDecimalPlaces(parseInt(e.target.value))}
                    className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="w-12 text-center">
                    <input
                      type="number"
                      min="2"
                      max="15"
                      value={tempDecimalPlaces}
                      onChange={(e) => setTempDecimalPlaces(parseInt(e.target.value) || 2)}
                      className="w-full px-2 py-1 text-sm bg-slate-50 dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600 text-center text-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Example: π = {Math.PI.toFixed(tempDecimalPlaces)}
                </p>
              </div>

              {/* Scientific Notation */}
              <div>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={tempScientificNotation}
                    onChange={(e) => setTempScientificNotation(e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Scientific Notation
                    </span>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Display very large or small numbers in scientific notation
                    </p>
                  </div>
                </label>
                {tempScientificNotation && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 ml-7">
                    Example: 1234567890 = 1.23e+9
                  </p>
                )}
              </div>
            </div>
          </SettingCard>

          {/* Keyboard Shortcuts */}
          <SettingCard
            title="Keyboard Shortcuts"
            description="View and learn keyboard shortcuts for faster calculations"
          >
            <div className="space-y-4">
              <button
                onClick={() => setShowKeyboardShortcuts(!showKeyboardShortcuts)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200"
              >
                <Keyboard className="w-4 h-4" />
                <span>{showKeyboardShortcuts ? 'Hide' : 'Show'} Shortcuts</span>
              </button>

              {showKeyboardShortcuts && (
                <div className="space-y-4 max-h-80 overflow-y-auto">
                  {keyboardShortcuts.map((category) => (
                    <div key={category.category}>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                        {category.category}
                      </h4>
                      <div className="space-y-2">
                        {category.shortcuts.map((shortcut) => (
                          <div
                            key={shortcut.key}
                            className="flex items-center justify-between py-1"
                          >
                            <span className="text-sm text-slate-600 dark:text-slate-400">
                              {shortcut.description}
                            </span>
                            <kbd className="px-2 py-1 text-xs font-mono bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded border border-slate-200 dark:border-slate-600">
                              {shortcut.key}
                            </kbd>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </SettingCard>

          {/* About */}
          <SettingCard
            title="About"
            description="Information about the Advanced Calculator"
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">🧮</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                    Advanced Calculator
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Version 1.0.0
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <div className="flex items-start space-x-2">
                  <Info className="w-4 h-4 mt-0.5 text-blue-500" />
                  <div>
                    <p className="font-medium text-slate-900 dark:text-slate-100">Features:</p>
                    <ul className="list-disc list-inside space-y-1 mt-1">
                      <li>Basic arithmetic operations</li>
                      <li>Scientific calculations</li>
                      <li>Currency conversion with live rates</li>
                      <li>Unit conversions (length, weight, temperature, etc.)</li>
                      <li>Calculation history with export</li>
                      <li>Memory functions</li>
                      <li>Keyboard shortcuts</li>
                      <li>Dark/Light theme support</li>
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Built with React, TypeScript, and Tailwind CSS
                  </p>
                </div>
              </div>
            </div>
          </SettingCard>
        </div>

        {/* Save Reminder */}
        {(tempDecimalPlaces !== decimalPlaces || tempScientificNotation !== scientificNotation) && (
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <div className="flex items-center space-x-2">
              <Info className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                You have unsaved changes. Click "Save Changes" to apply your settings.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}