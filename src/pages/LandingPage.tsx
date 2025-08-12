import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, DollarSign, Ruler, History } from 'lucide-react';

const features = [
  {
    name: 'Advanced Calculations',
    description: 'From basic arithmetic to complex scientific functions, we have you covered.',
    icon: Calculator,
  },
  {
    name: 'Currency Conversion',
    description: 'Get real-time exchange rates and convert currencies with ease.',
    icon: DollarSign,
  },
  {
    name: 'Unit Conversion',
    description: 'Convert between a wide range of units for length, weight, temperature, and more.',
    icon: Ruler,
  },
  {
    name: 'Calculation History',
    description: 'Never lose track of your calculations. Your history is saved automatically.',
    icon: History,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-100 dark:from-slate-900 dark:to-blue-900 text-slate-900 dark:text-slate-50">
      <header className="py-6">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Calculator className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold">Advanced Calculator</h1>
          </div>
          <Link
            to="/app"
            className="inline-block bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Launch App
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-5xl font-extrabold text-blue-600 dark:text-blue-400">
          The Last Calculator You'll Ever Need
        </h2>
        <p className="mt-4 text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          A powerful, feature-rich calculator that runs in your browser. Perfect for students, professionals, and anyone in between.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="relative">
            <img src="/calculator-light.png" alt="Calculator in Light Mode" className="rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300" />
          </div>
          <div className="relative">
            <img src="/calculator-dark.png" alt="Calculator in Dark Mode" className="rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300" />
          </div>
        </div>

        <div className="mt-24">
          <h3 className="text-3xl font-bold">Features</h3>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {features.map((feature) => (
              <div key={feature.name} className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
                <feature.icon className="w-8 h-8 text-blue-500 dark:text-blue-400" />
                <h4 className="mt-4 text-xl font-semibold">{feature.name}</h4>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="py-8 mt-16 text-center text-sm text-slate-500 dark:text-slate-400">
        <p>Built with React, TypeScript, and Tailwind CSS.</p>
      </footer>
    </div>
  );
}
