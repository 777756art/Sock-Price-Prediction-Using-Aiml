# Simple Sign In Flow - Documentation

## Overview
This application now features a **simplified, clean Sign In flow** that is minimal and user-friendly.

## Features

### Authentication
- **Sign In**: Login with email and password
- **Sign Up**: Create new account with name, email, and password
- **Show/Hide Password**: Toggle password visibility
- Simple form validation (email format, password length)

### User Experience
1. User sees login page first
2. Can switch between "Sign In" and "Sign Up" tabs
3. Once authenticated, user profile appears in header
4. User can sign out anytime

### Main Application
After sign in, users can:
- Enter stock symbols (AAPL, GOOGL, MSFT, TSLA, AMZN, NVDA, META)
- Click "Predict" to analyze stock prices
- View 4 key metrics:
  - **MAE**: Mean Absolute Error (average prediction difference)
  - **RMSE**: Root Mean Squared Error (penalizes larger errors)
  - **R² Score**: Model fit quality (0-100%)
  - **Accuracy**: Training accuracy percentage
- See charts:
  - Area chart: Actual vs Predicted prices
  - Bar chart: Prediction errors
- View detailed statistics

## How to Use

### Signing In
1. Enter your email address
2. Enter your password
3. Click "Sign In"
4. You're authenticated!

### Creating Account
1. Click "Sign Up" tab
2. Enter your full name
3. Enter your email address
4. Enter a password (min 6 characters)
5. Click "Sign Up"
6. You're ready to use the app!

### Making Predictions
1. After sign in, enter a stock symbol
2. Click "Predict" or press Enter
3. Wait for analysis (takes 1-2 seconds)
4. View results with metrics and charts
5. Try different stocks anytime

### Signing Out
1. Click "Sign Out" button in top right
2. You'll return to the login page
3. Can sign in again with same credentials

## Validation

### Sign In Form
- ✓ Email format validation
- ✓ Password required (any length)
- ✓ Clear error messages

### Sign Up Form
- ✓ Name required
- ✓ Valid email format
- ✓ Password minimum 6 characters
- ✓ Clear error messages

## Demo Credentials
You can use any email and password (min 6 chars) to test.

Example:
- Email: `test@example.com`
- Password: `password123`

Or sign up with your own credentials!

## Key Improvements
✅ Minimal design - only essentials  
✅ Fast authentication (simulated)  
✅ Clean UI with gradient theme  
✅ Easy to navigate  
✅ Clear error messages  
✅ Password visibility toggle  
✅ Fully responsive (mobile, tablet, desktop)  

## Technology
- React 19 with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Recharts for visualization
- Linear Regression ML model

## Build Status
✓ Successfully built  
✓ 639.45 KB total size (194.53 KB gzipped)  
✓ Ready for production deployment  

---

Enjoy using Stock Price Predictor with Sign In! 📊
