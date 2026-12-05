# Stock Dashboard

A comprehensive web application for analyzing and comparing stocks across various financial metrics.

## 📊 Features

- **Stock Search**: Find stocks by symbol or name
- **Detailed Stock Views**: Access comprehensive financial data for any stock
- **Financial Metrics**: View over 100 financial metrics and ratios
- **Stock Comparison**: Compare multiple stocks side-by-side across selected metrics
- **Watchlists**: Create and manage custom watchlists to track your favorite securities
- **Data Visualization**: Interactive charts for analyzing historical price data
- **Notes**: Add personal notes to stocks in your watchlists

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router for navigation
- Chart.js for data visualization
- CSS for styling

### Backend
- Node.js with Express
- MongoDB for database storage
- JWT for authentication
- RESTful API architecture

## 🚀 Getting Started

### Prerequisites
- Node.js 20 or later (required by the frontend); use a supported LTS release
- MongoDB (local or Atlas connection)

### Installation

1. Clone the repository:
```
git clone https://github.com/chetankhatri1/stock-dash-claude.git
cd stock-dash-claude
```

2. Install backend dependencies:
```
cd backend
npm install
```

3. Install frontend dependencies:
```
cd ../frontend
npm install
```

4. Create a `.env` file in the backend directory with the following variables:
```
PORT=5001
MONGODB_URI=mongodb://localhost:27017/stockapp
JWT_SECRET=your_secret_key_change_this_in_production
```

5. Start the backend server:
```
cd backend
npm run dev
```

6. Start the frontend development server:
```
cd frontend
npm start
```

7. Open your browser and navigate to `http://localhost:3000` or the port shown in the console

## 📚 Key Components

- **Search Functionality**: Easily find stocks by symbol or company name
- **Interactive Dashboard**: View key financial metrics at a glance
- **Detailed Stock Analysis**: Dive deep into specific stock metrics
- **Customizable Watchlists**: Track your favorite securities
- **Comparison Tool**: Analyze multiple stocks side-by-side
- **Historical Data**: View performance over time with interactive charts

## ✨ Demo Data

The application comes pre-loaded with sample data for popular stocks including:
- Apple (AAPL)
- Microsoft (MSFT)
- Google (GOOG)
- Amazon (AMZN)
- NVIDIA (NVDA)
- S&P 500 ETF (SPY)
- Invesco QQQ ETF (QQQ)

## 📁 Project Structure
```
stock-dash-claude/
├── backend/
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Express middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # Express routes
│   └── server.js        # Entry point
│
├── frontend/
│   ├── public/          # Static files
│   └── src/
│       ├── api/         # API service functions
│       ├── components/  # React components
│       ├── context/     # React context
│       └── utils/       # Utility functions
│
└── README.md            # Project documentation
```

## 📝 License

This project is licensed under the MIT License.

## 📌 Note

This application uses placeholder data for development purposes. In a production environment, you would connect to a financial data API for real-time information.