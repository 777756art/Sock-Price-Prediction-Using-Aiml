# Stock Price Predictor Pro - Usage Guide

## 🚀 Getting Started

### First Launch
1. Open the application in your web browser
2. You'll see a clean dashboard with an input field
3. The default stock symbol is "AAPL" (Apple)

## 📋 Main Interface Tour

### Header Section
- **Title**: "Stock Price Predictor Pro"
- **Subtitle**: "Advanced AI-powered stock price predictions using Linear Regression"
- **Design**: Blue-to-cyan gradient background

### Control Panel
Located at the top of the page:
- **Stock Symbol Input**: Enter any valid stock ticker
- **Predict Button**: Starts the analysis
- **Advanced Button**: Expands advanced options
- **Export Button**: (appears after predictions) Downloads CSV file

## 🎯 Basic Usage

### Step 1: Enter a Stock Symbol
```
1. Click on the input field
2. Type stock symbol (e.g., AAPL, GOOGL, MSFT)
3. Symbols are auto-converted to uppercase
```

Common symbols:
- **AAPL** - Apple
- **GOOGL** - Alphabet (Google)
- **MSFT** - Microsoft
- **AMZN** - Amazon
- **TSLA** - Tesla
- **META** - Meta (Facebook)
- **NVDA** - NVIDIA

### Step 2: Click Predict
```
1. Click the blue "Predict" button
2. Wait for "Analyzing..." state to complete
3. Results will appear below automatically
```

### Step 3: View Results
Results include:
- **4 Metric Cards**: MAE, RMSE, R², Accuracy
- **Price Chart**: Area chart of actual vs predicted
- **Error Chart**: Shows prediction errors
- **Future Forecast**: Predicted price in 30 days
- **Statistics**: Detailed 8-card metrics dashboard

## 🔍 Understanding the Results

### Metric Cards (Top Row)

#### 1. MAE (Mean Absolute Error)
- **What it means**: Average error in dollars
- **Lower is better**: Aim for smaller values
- **Example**: MAE of $2.50 means average 2.50 dollar error
- **Color**: Blue gradient

#### 2. RMSE (Root Mean Squared Error)
- **What it means**: Penalizes larger errors more heavily
- **Lower is better**: Indicates consistent predictions
- **Example**: RMSE of $3.20 accounts for error magnitude
- **Color**: Green gradient

#### 3. R² Score (Coefficient of Determination)
- **What it means**: How well model fits the data (0-100%)
- **Higher is better**: Closer to 100% is better
- **Example**: R² of 85% means model explains 85% of variance
- **Perfect**: 100% = perfect fit (rare)
- **Color**: Yellow gradient

#### 4. Accuracy (Training Accuracy)
- **What it means**: Model performance on training data
- **Higher is better**: Percentage value (0-100%)
- **Example**: 78% means good predictive ability
- **Color**: Purple gradient

### Price Comparison Chart (Area Chart)
- **X-Axis**: Timeline of test period
- **Y-Axis**: Stock price in dollars
- **Blue Line**: Actual historical prices
- **Orange Line**: Model's predictions
- **Gap**: Difference between actual and predicted

**How to read it**:
- Lines close together = good predictions
- Lines far apart = prediction errors
- Hover for exact values

### Error Analysis Chart (Bar Chart)
- **X-Axis**: Timeline of test period
- **Y-Axis**: Error amount in dollars
- **Bars**: Prediction error for each date
- **Trend Line**: Error pattern visualization

**How to read it**:
- Smaller bars = better predictions
- Consistent height = consistent errors
- Spikes = days with large errors

### Future Price Forecast Card
Shows three key values:
1. **Current Average Price**: Average of actual prices
2. **Predicted Price**: Stock price after selected days
3. **Expected Change**: Percentage increase/decrease

**Colors**:
- Green text = Price increase predicted
- Red text = Price decrease predicted

## ⚙️ Advanced Features

### Accessing Advanced Options
```
1. Click "Advanced" button
2. Panel expands below the input section
3. Two main options appear
```

### Option 1: Days Ahead to Predict
```
Purpose: Set how many days in the future to predict
Range: 1 to 365 days
Default: 30 days

How to use:
1. Find the "Days Ahead to Predict" input
2. Enter a number (e.g., 60)
3. Run a new prediction
4. Future forecast updates automatically
```

### Option 2: Compare Multiple Stocks
```
Purpose: Analyze multiple stocks side-by-side
Quick presets: MSFT, GOOGL, AMZN, TSLA, META, NVDA

How to use:
1. Click on any preset stock symbol
2. Button turns purple (selected)
3. Analysis runs in background
4. Results appear below in a grid
5. Click again to deselect
```

## 💾 Exporting Results

### Download CSV File
```
1. After getting predictions
2. Click the green "Export" button
3. File downloads automatically
4. Filename: [SYMBOL]_predictions.csv
```

### CSV File Format
```
Date,Actual,Predicted,Error
2024-01-15,150.25,150.10,0.15
2024-01-16,151.30,151.45,0.15
2024-01-17,149.80,150.20,0.40
...
```

### Using the CSV
- Import to Excel
- Analyze in Python/R
- Create custom charts
- Further statistical analysis

## 📖 Learning Sections

### How It Works (📚)
Click the expandable section to learn:
- Data collection process
- Preprocessing steps
- Machine learning training
- Evaluation methods
- Forecasting approach

### Detailed Statistics (📊)
View 8 comprehensive metrics:
- Stock Symbol analyzed
- Number of data points
- Average actual price
- Average predicted price
- MAE value
- RMSE value
- R² score
- Training accuracy

### Tips & Tricks (💡)
10 practical tips including:
- Stock symbols to try
- Metric interpretations
- Comparison strategies
- Export procedures
- Model limitations

### Model Explanation (🔬)
Educational content about:
- Linear Regression concept
- Feature engineering
- Train/test split methodology
- Why linear regression is useful

## 🎮 Interactive Features

### Metric Card Selection
```
Click any metric card to:
- Highlight it with a white ring
- Focus attention on that metric
- Click again to deselect
```

### Chart Interaction
```
Hover on charts to:
- See exact values
- View date information
- Display metric names
- See color legends
```

### Section Expansion
```
Click section headers to:
- Expand detailed content
- Read explanations
- View additional metrics
- Collapse to hide content
```

## 🔄 Workflow Examples

### Example 1: Quick Analysis
```
Time: 2 minutes

1. Page loads (AAPL default)
2. Click "Predict"
3. View metric cards
4. Scroll to see charts
5. Done!
```

### Example 2: Multi-Stock Comparison
```
Time: 5 minutes

1. Enter first symbol (AAPL)
2. Click "Predict"
3. Click "Advanced"
4. Click MSFT preset button
5. Click GOOGL preset button
6. View comparison section
7. Analyze side-by-side metrics
```

### Example 3: Detailed Analysis
```
Time: 10 minutes

1. Enter symbol (TSLA)
2. Click "Predict"
3. View initial results
4. Read "How It Works" section
5. Expand "Detailed Statistics"
6. Review all 8 metrics
7. Read "Tips & Tricks"
8. Change "Days Ahead" to 90
9. Click "Predict" again
10. Compare future price predictions
11. Click "Export" to download CSV
```

### Example 4: Learning Workflow
```
Time: 15 minutes

1. Click "How It Works"
2. Read the data pipeline
3. Click "Model Explanation"
4. Learn about Linear Regression
5. Read "Tips & Tricks"
6. Try different symbols
7. Compare multiple stocks
8. Expand "Detailed Statistics"
9. Understand each metric
10. Click "Advanced" sections
```

## 💡 Pro Tips

### For Best Results
```
1. Try major stocks (AAPL, GOOGL, MSFT, AMZN)
   - More historical data
   - Better predictions

2. Look for high R² scores
   - Indicates good model fit
   - More reliable predictions

3. Compare MAE and RMSE
   - Similar values = consistent errors
   - Different values = some outliers

4. Understand limitations
   - Future prices are estimates
   - Based on past patterns only
```

### Common Mistakes to Avoid
```
❌ Don't rely on predictions alone
   → Use with professional financial advice

❌ Don't predict too far ahead
   → 30-60 days more reliable than 1 year

❌ Don't ignore high error metrics
   → Poor MAE/RMSE = unreliable predictions

❌ Don't assume linear patterns
   → Real markets are complex

✅ Do understand the model
   → Linear regression is simplified

✅ Do verify with other sources
   → Cross-check with financial data

✅ Do consider market factors
   → News, events, economic data
```

## 🐛 Troubleshooting

### Issue: "No data found for [SYMBOL]"
**Solution**:
- Check spelling of symbol
- Try a major stock (AAPL, GOOGL)
- Verify symbol is valid on Yahoo Finance

### Issue: Chart not showing
**Solution**:
- Wait for "Analyzing..." to complete
- Refresh the page
- Try a different stock symbol

### Issue: Predictions seem wrong
**Solution**:
- Check R² score (if low, model fit is poor)
- Try symbol with more data
- Read "Model Explanation" section
- Remember: This is simplified model

### Issue: Export button not appearing
**Solution**:
- Complete a prediction first
- Predictions must be loaded in results
- Try "Predict" again

### Issue: Advanced options not visible
**Solution**:
- Click "Advanced" button
- Panel expands below input
- Scroll down if needed

## 🎓 Educational Use

### For Students
```
Great for learning:
- Machine learning basics
- Data preprocessing techniques
- Model evaluation metrics
- Time-series analysis
- Data visualization
- Stock market concepts
```

### For Enthusiasts
```
Explore:
- How models make predictions
- Why linear regression works
- Impact of feature engineering
- Error analysis concepts
- Real stock data patterns
```

### For Traders (Research Only)
```
Note: Educational tool only!
- Generate baseline predictions
- Compare multiple stocks
- Analyze historical trends
- Test prediction approaches
- Understand model limitations
```

## 🔒 Data Privacy

Important notes:
- No data is stored
- No personal information collected
- API calls are to public Yahoo Finance
- Processing happens in your browser
- No tracking or analytics

## 🎯 Summary

### What You Can Do
✅ Predict stock prices using ML
✅ Compare multiple stocks
✅ Forecast future prices
✅ Analyze prediction errors
✅ Export results as CSV
✅ Learn about machine learning
✅ Visualize price trends
✅ Test different scenarios

### What You Should Remember
⚠️ Educational tool only
⚠️ Not financial advice
⚠️ Simplified model
⚠️ Past ≠ Future
⚠️ Use with professional guidance
⚠️ Market complexity not captured
⚠️ Verify with other sources

---

**Happy predicting! 📈**

For questions or issues, refer to:
- FEATURES.md - Detailed feature list
- ENHANCEMENTS.md - Extra features
- README.md - Complete documentation
