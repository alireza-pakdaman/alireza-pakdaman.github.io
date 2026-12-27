---
title: 'Stock Forecast App'
tagline: 'A Flask app that fits a Prophet model to daily prices and charts the forecast'
year: '2025'
role: 'Personal project'
stack: ['Python', 'Flask', 'Prophet', 'Plotly', 'pandas', 'Docker']
featured: true
order: 5
repo: 'https://github.com/alireza-pakdaman/stock-forecast-app'
hue: 150
poster: '../../assets/images/stock-forecast-app.webp'
posterAlt: 'Line chart of the S&P 500 since January 2025, with the forecast for the next 90 days and its 80% range'
cardImage: '../../assets/images/stock-forecast-app-card.webp'
---

Pick a ticker and a horizon, and the app pulls the price history, fits a model
and draws the forecast.

## The pipeline

- **Data:** daily prices back to 2000 from Yahoo Finance.
- **Model:** Prophet, for forecasts of 7 to 90 days, drawn as interactive
  Plotly charts with the uncertainty range.
- **Indicators:** moving averages, RSI, MACD and Bollinger Bands, computed in
  pandas.
- **Reports:** a PDF report and a CSV of the forecast.
- **Packaging:** Docker and gunicorn, a health-check route, and tests that
  run the whole way from the download to the forecast.

A learning project: it shows a clean pipeline, not a way to beat the market. The
picture is its forecast for the S&P 500 from December 27, 2026.
