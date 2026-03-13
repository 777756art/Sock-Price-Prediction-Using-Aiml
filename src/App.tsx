import { useState } from 'react';
import { AreaChart, Area, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from 'recharts';
import { fetchStockData, preprocessData, trainModel, evaluateModel } from './utils/stockPrediction';
import { TrendingUp, ChevronDown } from 'lucide-react';

interface PredictionResult {
  data: any[];
  metrics: {
    mae: number;
    rmse: number;
    r2: number;
  };
  trainingAccuracy: number;
  symbol: string;
  dataPoints: number;
  avgActual: number;
  avgPredicted: number;
}

export function App() {
  const [symbol, setSymbol] = useState('AAPL');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState('');
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [forecastDays, setForecastDays] = useState(30);

  const handlePredict = async () => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const rawData = await fetchStockData(symbol);
      
      if (!rawData || rawData.length === 0) {
        setError(`No data found for ${symbol}. Please check the symbol and try again.`);
        setLoading(false);
        return;
      }

      const processedData = preprocessData(rawData);
      const splitPoint = Math.floor(processedData.length * 0.8);
      const trainData = processedData.slice(0, splitPoint);
      const testData = processedData.slice(splitPoint);

      const model = trainModel(trainData);

      const predictions = testData.map((item) => ({
        ...item,
        actual: item.close,
        predicted: model.predict([item.daysAgo])
      }));

      const metrics = evaluateModel(predictions);

      const trainPredictions = trainData.map((item) => ({
        actual: item.close,
        predicted: model.predict([item.daysAgo])
      }));
      
      const trainMae = trainPredictions.reduce((sum: number, p) => sum + Math.abs(p.actual - p.predicted), 0) / trainPredictions.length;
      const priceRange = Math.max(...trainPredictions.map((p) => p.actual)) - Math.min(...trainPredictions.map((p) => p.actual));
      const trainingAccuracy = Math.max(0, 100 - (trainMae / priceRange * 100));

      const chartData = predictions.map((item) => ({
        date: item.date,
        actual: parseFloat(item.close.toFixed(2)),
        predicted: parseFloat(item.predicted.toFixed(2)),
        error: Math.abs(item.close - item.predicted)
      }));

      const avgActual = chartData.reduce((sum, d) => sum + d.actual, 0) / chartData.length;
      const avgPredicted = chartData.reduce((sum, d) => sum + d.predicted, 0) / chartData.length;

      const resultData: PredictionResult = {
        data: chartData,
        metrics,
        trainingAccuracy: Math.min(100, Math.max(0, trainingAccuracy)),
        symbol: symbol,
        dataPoints: chartData.length,
        avgActual,
        avgPredicted
      };

      setResult(resultData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const ToggleSection = ({ title, section }: { title: string; section: string }) => (
    <button
      onClick={() => setExpandedSection(expandedSection === section ? null : section)}
      className="w-full flex items-center justify-between bg-slate-700 hover:bg-slate-600 p-4 rounded-lg transition"
    >
      <span className="font-semibold text-lg">{title}</span>
      <ChevronDown size={20} className={`transition ${expandedSection === section ? 'rotate-180' : ''}`} />
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 py-6 px-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <TrendingUp size={36} />
          <div>
            <h1 className="text-3xl font-bold">Stock Price Predictor</h1>
            <p className="text-blue-100 text-sm">AI-Powered Predictions with Machine Learning</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-6">
        {/* Input Section */}
        <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700">
          <label className="block text-sm font-semibold mb-3">Stock Symbol</label>
          <div className="flex gap-4">
            <input
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              onKeyPress={(e) => e.key === 'Enter' && handlePredict()}
              placeholder="Enter stock symbol (AAPL, GOOGL, MSFT, AMZN, TSLA...)"
              className="flex-1 px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={handlePredict}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 px-8 py-3 rounded-lg font-semibold transition"
            >
              {loading ? 'Analyzing...' : 'Predict'}
            </button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-900 border border-red-700 rounded-lg text-red-200 text-sm">
              ✕ {error}
            </div>
          )}
        </div>

        {/* Advanced Options */}
        {result && (
          <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700">
            <label className="block text-sm font-semibold mb-3">Forecast Horizon (Days)</label>
            <input
              type="range"
              min="1"
              max="365"
              value={forecastDays}
              onChange={(e) => setForecastDays(parseInt(e.target.value))}
              className="w-full"
            />
            <p className="text-sm text-slate-400 mt-2">Forecast {forecastDays} days ahead</p>
          </div>
        )}

        {/* Results Section */}
        {result && (
          <div className="space-y-4">
            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-lg shadow-lg cursor-pointer hover:from-blue-700 hover:to-blue-800 transition">
                <p className="text-sm text-blue-100 mb-2">MAE (Mean Absolute Error)</p>
                <p className="text-3xl font-bold">${result.metrics.mae.toFixed(2)}</p>
                <p className="text-xs text-blue-200 mt-2">Average prediction error</p>
              </div>
              <div className="bg-gradient-to-br from-green-600 to-green-700 p-4 rounded-lg shadow-lg cursor-pointer hover:from-green-700 hover:to-green-800 transition">
                <p className="text-sm text-green-100 mb-2">RMSE</p>
                <p className="text-3xl font-bold">${result.metrics.rmse.toFixed(2)}</p>
                <p className="text-xs text-green-200 mt-2">Root mean squared error</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 p-4 rounded-lg shadow-lg cursor-pointer hover:from-yellow-700 hover:to-yellow-800 transition">
                <p className="text-sm text-yellow-100 mb-2">R² Score</p>
                <p className="text-3xl font-bold">{(result.metrics.r2 * 100).toFixed(1)}%</p>
                <p className="text-xs text-yellow-200 mt-2">Model fit quality</p>
              </div>
              <div className="bg-gradient-to-br from-purple-600 to-purple-700 p-4 rounded-lg shadow-lg cursor-pointer hover:from-purple-700 hover:to-purple-800 transition">
                <p className="text-sm text-purple-100 mb-2">Training Accuracy</p>
                <p className="text-3xl font-bold">{result.trainingAccuracy.toFixed(1)}%</p>
                <p className="text-xs text-purple-200 mt-2">Training set performance</p>
              </div>
            </div>

            {/* Price Chart */}
            <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700">
              <h2 className="text-xl font-bold mb-4">📈 Actual vs Predicted Prices - {result.symbol}</h2>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={result.data}>
                  <defs>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="date" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                  <Legend />
                  <Area type="monotone" dataKey="actual" stroke="#06b6d4" fillOpacity={1} fill="url(#colorActual)" name="Actual Price" />
                  <Area type="monotone" dataKey="predicted" stroke="#f59e0b" fillOpacity={1} fill="url(#colorPredicted)" name="Predicted Price" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Error Analysis */}
            <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700">
              <h2 className="text-xl font-bold mb-4">📉 Prediction Errors Analysis</h2>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={result.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="date" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                  <Bar dataKey="error" fill="#ef4444" name="Prediction Error ($)" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Expandable Sections */}
            <div className="space-y-2">
              <ToggleSection title="📊 Model Statistics" section="stats" />
              {expandedSection === 'stats' && (
                <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-slate-700 p-4 rounded-lg">
                      <p className="text-slate-400 text-sm">Stock Symbol</p>
                      <p className="text-2xl font-bold">{result.symbol}</p>
                    </div>
                    <div className="bg-slate-700 p-4 rounded-lg">
                      <p className="text-slate-400 text-sm">Test Data Points</p>
                      <p className="text-2xl font-bold">{result.dataPoints}</p>
                    </div>
                    <div className="bg-slate-700 p-4 rounded-lg">
                      <p className="text-slate-400 text-sm">Avg Actual Price</p>
                      <p className="text-2xl font-bold">${result.avgActual.toFixed(2)}</p>
                    </div>
                    <div className="bg-slate-700 p-4 rounded-lg">
                      <p className="text-slate-400 text-sm">Avg Predicted Price</p>
                      <p className="text-2xl font-bold">${result.avgPredicted.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              )}

              <ToggleSection title="🔬 How It Works" section="how" />
              {expandedSection === 'how' && (
                <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700 space-y-4 text-slate-300">
                  <div>
                    <h3 className="font-semibold text-white mb-2">📥 Data Collection</h3>
                    <p className="text-sm">5 years of historical stock data (Date, Open, High, Low, Close, Volume) fetched from Yahoo Finance API.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">🔧 Data Preprocessing</h3>
                    <p className="text-sm">Missing values handled, dates formatted, numerical data normalized for better model performance.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">✂️ Train-Test Split</h3>
                    <p className="text-sm">Dataset split into 80% training and 20% testing sets maintaining chronological order.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">🤖 Model Training</h3>
                    <p className="text-sm">Linear Regression model trained on historical closing prices to predict future prices.</p>
                  </div>
                </div>
              )}

              <ToggleSection title="📚 Tips & Tricks" section="tips" />
              {expandedSection === 'tips' && (
                <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700 space-y-3 text-slate-300 text-sm">
                  <p>✓ Try different stock symbols to compare prediction accuracy</p>
                  <p>✓ Higher R² scores indicate better model fit</p>
                  <p>✓ MAE and RMSE measure prediction error in dollars</p>
                  <p>✓ Linear regression works best for trending markets</p>
                  <p>✓ Past performance doesn't guarantee future results</p>
                </div>
              )}

              <ToggleSection title="⚠️ Model Limitations" section="limits" />
              {expandedSection === 'limits' && (
                <div className="bg-slate-800 rounded-lg p-6 shadow-xl border border-slate-700 space-y-3 text-slate-300 text-sm">
                  <p>• Educational purposes only - not financial advice</p>
                  <p>• Simplified linear model cannot capture market complexity</p>
                  <p>• Does not account for external events or news</p>
                  <p>• Past performance does not indicate future results</p>
                  <p>• Consult financial advisors before making decisions</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!result && !loading && (
          <div className="text-center py-16">
            <div className="text-7xl mb-6">📊</div>
            <h2 className="text-3xl font-bold mb-3">Ready to Predict?</h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
              Enter a stock symbol above and click "Predict" to analyze historical data and train a machine learning model to forecast future prices.
            </p>
            <div className="inline-flex gap-4 text-sm text-slate-400">
              <span>Try: AAPL</span>
              <span>•</span>
              <span>GOOGL</span>
              <span>•</span>
              <span>MSFT</span>
              <span>•</span>
              <span>AMZN</span>
              <span>•</span>
              <span>TSLA</span>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-slate-900 border-t border-slate-700 py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-700">
            <div>
              <h3 className="font-semibold mb-3">About This Tool</h3>
              <p className="text-slate-400 text-sm">Educational stock price prediction using machine learning and historical data analysis.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">How to Use</h3>
              <p className="text-slate-400 text-sm">Enter any stock symbol (AAPL, GOOGL, etc.), and the AI model will predict prices based on 5 years of historical data.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Disclaimer</h3>
              <p className="text-slate-400 text-sm">For educational purposes only. Not financial advice. Always consult professionals before investing.</p>
            </div>
          </div>
          <div className="text-center text-slate-500 text-sm">
            <p>© 2024 Stock Price Predictor • Built with React, Machine Learning & Data Science</p>
          </div>
        </div>
      </div>
    </div>
  );
}
