# Crypto Tracker

A React-based cryptocurrency tracking application that displays real-time crypto prices, detailed coin information, price charts, and the latest crypto news.

## Features

- **Crypto List Dashboard**: View top 10 cryptocurrencies by total volume
- **Search Functionality**: Filter cryptocurrencies by name or symbol
- **Detailed Coin View**: Click on any coin to see comprehensive details including:
  - Current price and market data
  - 30-day price history chart
  - Algorithm and proof type information
  - Volume, market cap, and price changes
- **Live Crypto News**: Side panel with latest cryptocurrency news articles
- **Responsive Design**: Clean, dark-themed interface

## Technologies Used

- **React** - Frontend framework
- **React Router** - Navigation and routing
- **Recharts** - Data visualization for price charts
- **CryptoCompare API** - Real-time cryptocurrency data
- **Vite** - Build tool and development server

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- CryptoCompare API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Yaminiiii7/Realtime_Crypto_Tracker.git
cd crypto-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory and add your CryptoCompare API key:
```
VITE_APP_API_KEY=your_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── CoinChart.jsx       # Price chart component
│   │   ├── CoinDetail.jsx      # Detailed coin information
│   │   ├── CoinInfo.jsx        # Coin list item component
│   │   ├── CryptoNews.jsx      # News feed component
│   │   └── SideNav.jsx         # Side navigation with news
│   ├── routes/
│   │   ├── DetailView.jsx      # Coin detail page route
│   │   ├── Layout.jsx          # App layout wrapper
│   │   └── NotFound.jsx        # 404 page
│   ├── App.jsx                 # Main app component
│   ├── main.jsx               # App entry point
│   ├── App.css                # App styles
│   └── index.css              # Global styles
└── README.md
```

## API Integration

This project uses the [CryptoCompare API](https://min-api.cryptocompare.com/) for:
- Fetching top cryptocurrencies by volume
- Real-time price data
- Historical price data for charts
- Cryptocurrency news articles
- Detailed coin information

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features in Detail

### Main Dashboard
- Displays top 10 cryptocurrencies filtered by valid algorithm and proof type
- Real-time USD prices for each coin
- Search bar to filter coins by name or symbol

### Coin Details Page
- Comprehensive information including description, algorithm, and key metrics
- Interactive 30-day price chart
- Market data including volume, market cap, and price changes
- Direct links to coin resources

### News Feed
- Live feed of latest cryptocurrency news
- Clickable articles that open in new tabs


## Acknowledgments

- [CryptoCompare](https://www.cryptocompare.com/) for providing the API
- [Recharts](https://recharts.org/) for the charting library