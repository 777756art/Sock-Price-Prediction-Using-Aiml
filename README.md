# 📈 Stock Price Predictor Pro

A sophisticated web application for stock price prediction using Machine Learning with a beautiful, interactive user interface.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-purple?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-cyan?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🔮 Core Prediction Features
- **Real-time Stock Data**: Fetches 5 years of historical data from Yahoo Finance
- **ML Model**: Linear Regression for price predictions
- **Data Preprocessing**: Handles missing values, normalizes data, features engineering
- **80/20 Split**: 80% training data, 20% testing data
- **Future Forecasting**: Predict prices 1-365 days ahead
- **Comprehensive Metrics**: MAE, RMSE, R² Score, Training Accuracy

### 📊 Visualization & Analysis
- **Area Chart**: Beautiful visualization of actual vs predicted prices
- **Error Analysis**: Bar chart showing prediction errors
- **Interactive Tooltips**: Hover for detailed values
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Color-Coded Metrics**: Visual differentiation by metric type

### 🎯 Advanced Features
- **Multi-Stock Comparison**: Compare predictions across different stocks
- **CSV Export**: Download predictions and analysis results
- **Customizable Horizon**: Set prediction days (1-365)
- **Clickable Metrics**: Highlight specific metrics for focus
- **Quick Presets**: One-click comparison with MSFT, GOOGL, AMZN, TSLA, META, NVDA

### 📚 Educational Content
- **How It Works**: Complete data pipeline explanation
- **Model Explanation**: Learn about Linear Regression
- **Tips & Tricks**: 10 practical user tips
- **Detailed Statistics**: 8-card comprehensive metrics dashboard
- **Professional Disclaimers**: Clear limitations and warnings

## 🚀 Quick Start

### Installation

1. Clone the repository
```bash
git clone <repo-url>
cd stock-price-predictor
```

2. Install dependencies
```bash
npm install
```

3. Run development server
```bash
npm run dev
```

4. Build for production
```bash
npm run build
```

### Usage

1. **Basic Prediction**
   - Enter stock symbol (e.g., AAPL)
   - Click "Predict"
   - View results

2. **Advanced Analysis**
   - Click "Advanced" button
   - Adjust "Days Ahead to Predict"
   - Click stock symbols to compare
   - View metrics side-by-side

3. **Export Data**
   - After prediction
   - Click "Export" button
   - CSV file downloads automatically

## 📁 Project Structure

```
├── src/
│   ├── App.tsx                    # Main application component
│   ├── main.tsx                   # React entry point
│   ├── index.css                  # Tailwind CSS imports
│   └── utils/
│       ├── stockPrediction.ts     # ML and data processing
│       └── cn.ts                  # Utility functions
├── index.html                     # HTML template
├── vite.config.ts                # Vite configuration
├── tsconfig.json                 # TypeScript configuration
├── FEATURES.md                   # Detailed feature list
├── ENHANCEMENTS.md              # Extra features documentation
└── README.md                     # This file
```

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Tailwind CSS** - Styling

### Data & ML
- **Axios** - HTTP requests
- **Recharts** - Data visualization
- **Linear Regression** - Custom ML implementation
- **Yahoo Finance** - Stock data source

### Icons & UI
- **Lucide React** - Beautiful icons
- **Recharts** - Interactive charts

## 📊 How It Works

### 1. Data Collection
```typescript
Fetches from Yahoo Finance API
5 years of historical data
Includes: Date, Open, High, Low, Close, Volume
```

### 2. Data Preprocessing
```typescript
✓ Forward-fill missing values
✓ Convert date formats
✓ Normalize numerical data (Min-Max scaling)
✓ Feature engineering (days-ago feature)
✓ Data validation
```

### 3. Model Training
```typescript
Algorithm: Linear Regression
Training: 80% of data
Testing: 20% of data
Features: Historical closing prices
Method: Least squares fit
```

### 4. Evaluation
```typescript
MAE (Mean Absolute Error): Average error in $
RMSE (Root Mean Squared Error): Penalizes larger errors
R² Score: Model fit quality (0-100%)
Training Accuracy: Performance on training data
```

### 5. Visualization
```typescript
Area Chart: Actual vs Predicted prices
Error Chart: Prediction error analysis
Interactive: Hover tooltips and legends
Responsive: Auto-adjusts to screen size
```

## 🎯 Use Cases

| Use Case | Description |
|----------|-------------|
| **Stock Analysis** | Analyze historical trends and predict future prices |
| **Portfolio Research** | Compare multiple stocks' performance |
| **Learning** | Educational tool for ML and finance |
| **Trading Decisions** | Generate predictions for informed trading |
| **Data Visualization** | Beautiful, interactive price charts |

## 📈 Performance Metrics

- **Build Size**: 659 KB (199 KB gzipped)
- **Bundle**: Single HTML file (production ready)
- **Load Time**: Optimized for fast performance
- **API Calls**: Efficient with fallback data
- **Responsive**: Smooth on all devices

## 🎨 UI Features

### Color Scheme
```
Primary: Blue (#0369a1) → Cyan (#0891b2)
Success: Green (#16a34a)
Warning: Red (#dc2626)
Info: Purple (#9333ea)
Background: Dark Slate (#0f172a)
```

### Responsive Design
- **Mobile**: Single column, stacked elements
- **Tablet**: 2-column grids, optimized spacing
- **Desktop**: 4-column metrics, full layouts

### Interactive Elements
- Clickable metric cards (highlight on click)
- Collapsible sections with smooth animations
- Hover effects on buttons
- Loading states during analysis
- Error messages with styling
- Empty states with helpful text

## 🔒 Security & Privacy

- ✅ Client-side processing only
- ✅ No data storage
- ✅ Public API calls only
- ✅ No authentication required
- ✅ No personal data collection
- ✅ HTTPS ready

## ⚠️ Important Disclaimers

This application is for **educational purposes only**:

- ❌ NOT financial or investment advice
- ❌ Past performance ≠ future results
- ❌ Simplified model (linear regression only)
- ❌ Stock prices affected by many complex factors
- ❌ Use with professional financial guidance

## 🎓 Educational Value

Learn about:
- Machine Learning basics
- Linear Regression implementation
- Time-series data handling
- Data preprocessing techniques
- Model evaluation metrics
- React component development
- TypeScript type safety
- Tailwind CSS design patterns
- Interactive data visualization
- Responsive web design

## 🚀 Deployment

### Ready for Production
- ✅ Single-file bundle
- ✅ Minified and optimized
- ✅ Cross-browser compatible
- ✅ Mobile responsive
- ✅ SEO friendly
- ✅ Error handling

### Deploy to
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting
- AWS S3 + CloudFront
- Any static hosting

## 📦 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🔗 API Reference

### fetchStockData(symbol)
Fetches historical stock data from Yahoo Finance
```typescript
const data = await fetchStockData('AAPL');
```

### preprocessData(rawData)
Cleans and normalizes stock data
```typescript
const processed = preprocessData(rawData);
```

### trainModel(trainingData)
Trains Linear Regression model
```typescript
const model = trainModel(trainingData);
const prediction = model.predict([daysAgo]);
```

### evaluateModel(predictions)
Calculates performance metrics
```typescript
const metrics = evaluateModel(predictions);
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📄 License

MIT License - feel free to use this project

## 🙏 Acknowledgments

- Yahoo Finance for stock data
- React community for excellent documentation
- Tailwind CSS for utility-first styling
- Recharts for beautiful charts
- All contributors and users

## 📞 Support

For issues or questions:
1. Check FEATURES.md for detailed feature list
2. Review ENHANCEMENTS.md for extra features
3. Open an issue on GitHub

## 🎉 Get Started Now!

```bash
# Install dependencies
npm install

# Start development
npm run dev

# Visit http://localhost:5173
```

Enter a stock symbol and start predicting! 📈

---

**Built with ❤️ using React, Vite, and Tailwind CSS**

Made for learning, exploring, and understanding stock market predictions! 🚀
