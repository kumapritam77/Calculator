import React, { useState } from 'react';
import { Copy, Download, Star, Trash2, Search, Filter, Calendar } from 'lucide-react';
import { useCalculatorStore } from '@/store/calculatorStore';
import { cn } from '@/lib/utils';

export default function History() {
  const {
    history,
    clearHistory,
    toggleSaveCalculation,
    exportHistory
  } = useCalculatorStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'basic' | 'scientific' | 'currency' | 'unit' | 'saved'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'type'>('newest');
  const [showSaveDialog, setShowSaveDialog] = useState<string | null>(null);
  const [saveLabel, setSaveLabel] = useState('');

  // Filter and sort history
  const filteredHistory = history
    .filter(calc => {
      const matchesSearch = calc.expression.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           calc.result.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (calc.label && calc.label.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesFilter = filterType === 'all' || 
                           (filterType === 'saved' ? calc.saved : calc.type === filterType);
      
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'oldest':
          return a.timestamp.getTime() - b.timestamp.getTime();
        case 'type':
          return a.type.localeCompare(b.type);
        case 'newest':
        default:
          return b.timestamp.getTime() - a.timestamp.getTime();
      }
    });

  const handleCopyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const handleExport = () => {
    const csvContent = exportHistory();
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `calculator-history-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveCalculation = (id: string) => {
    if (saveLabel.trim()) {
      toggleSaveCalculation(id, saveLabel.trim());
      setShowSaveDialog(null);
      setSaveLabel('');
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'basic':
        return '🔢';
      case 'scientific':
        return '🧮';
      case 'currency':
        return '💱';
      case 'unit':
        return '📏';
      default:
        return '📊';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'basic':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200';
      case 'scientific':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200';
      case 'currency':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200';
      case 'unit':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200';
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200';
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Calculation History
          </h2>
          <div className="flex items-center space-x-3">
            {history.length > 0 && (
              <>
                <button
                  onClick={handleExport}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors duration-200"
                >
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
                <button
                  onClick={clearHistory}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Clear All</span>
                </button>
              </>
            )}
          </div>
        </div>

        {history.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
              No calculations yet
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              Start using the calculator to see your calculation history here.
            </p>
          </div>
        ) : (
          <>
            {/* Search and Filters */}
            <div className="mb-6 space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search calculations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-slate-100"
                />
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-slate-500" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Filter:</span>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value as any)}
                    className="px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm"
                  >
                    <option value="all">All</option>
                    <option value="basic">Basic</option>
                    <option value="scientific">Scientific</option>
                    <option value="currency">Currency</option>
                    <option value="unit">Unit</option>
                    <option value="saved">Saved</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="type">By Type</option>
                  </select>
                </div>

                <div className="text-sm text-slate-500 dark:text-slate-400">
                  {filteredHistory.length} of {history.length} calculations
                </div>
              </div>
            </div>

            {/* History List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredHistory.map((calc) => (
                <div
                  key={calc.id}
                  className={cn(
                    'p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 transition-all duration-200',
                    calc.saved && 'ring-2 ring-yellow-400 dark:ring-yellow-500'
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      {/* Type Badge */}
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={cn(
                          'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
                          getTypeColor(calc.type)
                        )}>
                          <span className="mr-1">{getTypeIcon(calc.type)}</span>
                          {calc.type.charAt(0).toUpperCase() + calc.type.slice(1)}
                        </span>
                        {calc.saved && (
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        )}
                      </div>

                      {/* Expression */}
                      <div className="font-mono text-slate-900 dark:text-slate-100 mb-1 break-all">
                        {calc.expression}
                      </div>

                      {/* Result */}
                      <div className="font-mono text-lg font-semibold text-green-600 dark:text-green-400 mb-2 break-all">
                        = {calc.result}
                      </div>

                      {/* Label */}
                      {calc.label && (
                        <div className="text-sm text-blue-600 dark:text-blue-400 mb-2">
                          📝 {calc.label}
                        </div>
                      )}

                      {/* Timestamp */}
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {calc.timestamp.toLocaleString()}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2 ml-4">
                      <button
                        onClick={() => handleCopyToClipboard(calc.result)}
                        className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors duration-200"
                        title="Copy result"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (calc.saved) {
                            toggleSaveCalculation(calc.id);
                          } else {
                            setShowSaveDialog(calc.id);
                            setSaveLabel(calc.label || '');
                          }
                        }}
                        className={cn(
                          'p-2 rounded transition-colors duration-200',
                          calc.saved
                            ? 'text-yellow-500 hover:text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-900/30'
                            : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                        )}
                        title={calc.saved ? 'Remove from saved' : 'Save calculation'}
                      >
                        <Star className={cn('w-4 h-4', calc.saved && 'fill-current')} />
                      </button>
                    </div>
                  </div>

                  {/* Save Dialog */}
                  {showSaveDialog === calc.id && (
                    <div className="mt-3 p-3 bg-slate-50 dark:bg-slate-700 rounded border-t border-slate-200 dark:border-slate-600">
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          placeholder="Add a label (optional)"
                          value={saveLabel}
                          onChange={(e) => setSaveLabel(e.target.value)}
                          className="flex-1 px-3 py-2 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-slate-100 text-sm"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              handleSaveCalculation(calc.id);
                            }
                          }}
                          autoFocus
                        />
                        <button
                          onClick={() => handleSaveCalculation(calc.id)}
                          className="px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm transition-colors duration-200"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setShowSaveDialog(null);
                            setSaveLabel('');
                          }}
                          className="px-3 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded text-sm transition-colors duration-200"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredHistory.length === 0 && searchTerm && (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  No matching calculations
                </h3>
                <p className="text-slate-500 dark:text-slate-400">
                  Try adjusting your search terms or filters.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}