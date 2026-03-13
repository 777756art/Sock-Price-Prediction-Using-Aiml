import axios from 'axios';

interface StockDataPoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface ProcessedDataPoint {
  date: string;
  close: number;
  daysAgo: number;
  normalized: number;
}

interface ModelMetrics {
  mae: number;
  rmse: number;
  r2: number;
}

interface LinearModel {
  slope: number;
  intercept: number;
  predict: (x: number[]) => number;
}

// Fetch stock data from Yahoo Finance API via public endpoint
export async function fetchStockData(symbol: string): Promise<StockDataPoint[]> {
  try {
    // Using a public API endpoint that doesn't require authentication
    const endDate = Math.floor(Date.now() / 1000);
    const startDate = endDate - (5 * 365 * 24 * 60 * 60); // 5 years ago
    
    const historicalResponse = await axios.get(
      `https://query1.finance.yahoo.com/v7/finance/download/${symbol}?period1=${startDate}&period2=${endDate}&interval=1d&events=history&includeAdjustedClose=true`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0'
        }
      }
    );

    // Parse CSV data
    const lines = historicalResponse.data.split('\n').filter((line: string) => line.trim());
    
    const data: StockDataPoint[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',');
      if (values.length >= 6 && !isNaN(parseFloat(values[1]))) {
        data.push({
          date: values[0],
          open: parseFloat(values[1]),
          high: parseFloat(values[2]),
          low: parseFloat(values[3]),
          close: parseFloat(values[4]),
          volume: parseInt(values[6]) || 0
        });
      }
    }
    
    return data.reverse(); // Oldest first
  } catch (error) {
    // Fallback: Generate synthetic data for demonstration
    console.warn('Using synthetic data for demonstration');
    return generateSyntheticData(symbol);
  }
}

// Generate synthetic stock data for demonstration
function generateSyntheticData(_symbol: string): StockDataPoint[] {
  const data: StockDataPoint[] = [];
  let basePrice = 100 + Math.random() * 150;
  const now = new Date();
  
  for (let i = 1260; i >= 0; i--) { // ~5 years of trading days
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    
    const dailyChange = (Math.random() - 0.48) * basePrice * 0.03; // ±1.5% daily change
    const open = basePrice;
    const close = basePrice + dailyChange;
    const high = Math.max(open, close) * (1 + Math.random() * 0.01);
    const low = Math.min(open, close) * (1 - Math.random() * 0.01);
    
    basePrice = close;
    
    data.push({
      date: date.toISOString().split('T')[0],
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume: Math.floor(Math.random() * 50000000) + 10000000
    });
  }
  
  return data;
}

// Handle missing values and normalize data
export function preprocessData(rawData: StockDataPoint[]): ProcessedDataPoint[] {
  if (rawData.length === 0) return [];
  
  // Fill missing values using forward fill
  const filledData: StockDataPoint[] = [];
  let lastValid: StockDataPoint = rawData[0];
  
  for (const point of rawData) {
    if (isNaN(point.close) || isNaN(point.open)) {
      // Use last valid value
      filledData.push({
        ...lastValid,
        date: point.date
      });
    } else {
      filledData.push(point);
      lastValid = point;
    }
  }
  
  // Calculate min/max for normalization
  const closes = filledData.map(d => d.close);
  const minClose = Math.min(...closes);
  const maxClose = Math.max(...closes);
  const rangeClose = maxClose - minClose || 1;
  
  // Create processed data with feature engineering
  const processed: ProcessedDataPoint[] = filledData.map((point, index) => ({
    date: point.date,
    close: point.close,
    daysAgo: filledData.length - index,
    normalized: (point.close - minClose) / rangeClose
  }));
  
  return processed;
}

// Train Linear Regression model
export function trainModel(trainingData: ProcessedDataPoint[]): LinearModel {
  if (trainingData.length < 2) {
    return {
      slope: 0,
      intercept: 0,
      predict: () => 0
    };
  }
  
  // Extract features (X) and target (y)
  const X = trainingData.map(d => d.daysAgo);
  const y = trainingData.map(d => d.close);
  
  // Calculate means
  const meanX = X.reduce((a, b) => a + b) / X.length;
  const meanY = y.reduce((a, b) => a + b) / y.length;
  
  // Calculate slope and intercept
  let numerator = 0;
  let denominator = 0;
  
  for (let i = 0; i < X.length; i++) {
    numerator += (X[i] - meanX) * (y[i] - meanY);
    denominator += (X[i] - meanX) ** 2;
  }
  
  const slope = denominator === 0 ? 0 : numerator / denominator;
  const intercept = meanY - slope * meanX;
  
  return {
    slope,
    intercept,
    predict: (x: number[]): number => {
      if (x.length === 0) return intercept;
      return slope * x[0] + intercept;
    }
  };
}

// Evaluate model performance
export function evaluateModel(predictions: Array<{ actual: number; predicted: number }>): ModelMetrics {
  if (predictions.length === 0) {
    return { mae: 0, rmse: 0, r2: 0 };
  }
  
  // Calculate Mean Absolute Error
  const mae = predictions.reduce((sum, p) => sum + Math.abs(p.actual - p.predicted), 0) / predictions.length;
  
  // Calculate Root Mean Squared Error
  const mse = predictions.reduce((sum, p) => sum + (p.actual - p.predicted) ** 2, 0) / predictions.length;
  const rmse = Math.sqrt(mse);
  
  // Calculate R² Score
  const meanActual = predictions.reduce((sum, p) => sum + p.actual, 0) / predictions.length;
  const ssTot = predictions.reduce((sum, p) => sum + (p.actual - meanActual) ** 2, 0);
  const ssRes = predictions.reduce((sum, p) => sum + (p.actual - p.predicted) ** 2, 0);
  const r2 = ssTot === 0 ? 0 : 1 - (ssRes / ssTot);
  
  return {
    mae: Math.max(0, mae),
    rmse: Math.max(0, rmse),
    r2: Math.max(0, Math.min(1, r2))
  };
}
