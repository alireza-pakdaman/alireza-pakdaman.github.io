---
title: 'TTC Delay Forecast'
tagline: 'A map of which subway lines, streetcars and buses in Toronto are most likely to be delayed, for any hour of the next week'
year: '2026'
role: 'Personal project'
stack: ['Python', 'PostgreSQL', 'TypeScript', 'React', 'Flask', 'Docker']
featured: true
order: 1
repo: 'https://github.com/alireza-pakdaman/ttc-delay-forecast'
link: 'https://alirezapakdaman.com/ttc-delay-forecast/'
linkLabel: 'Open the map'
hue: 35
poster: '../../assets/images/ttc-delay-forecast.webp'
posterAlt: 'Map of every TTC route, coloured by its chance of a delay at 5 PM with 20 cm of snow'
cardImage: '../../assets/images/ttc-delay-forecast-card.webp'
---

The TTC, Toronto's public transit, logs its delays, and the city publishes them
as open data: 1.3 million reports since 2014. This app turns the last five years
of reports, the schedule and the weather into one answer: which routes are most
likely to be delayed, for any hour of the next seven days.

## How it works

- **Data:** a Python pipeline downloads the city's files, brings almost thirteen
  years of changing formats into one table and loads it into PostgreSQL.
- **Forecast:** how often each route is delayed at that hour on that kind of
  day, moved up or down by snow, cold, heat, rain and holidays.
- **Map:** React and TypeScript draw every route. Two sliders answer "what if it
  snows?" right in the browser.
- **Operations:** Docker Compose starts everything with one command. GitHub
  Actions runs the tests and publishes a new forecast a few times a day. The
  public page has no server: it reads the saved answers of the Flask API from
  GitHub Pages.

## How good is it?

I replayed December 2025 to November 2026, using only what was known at the
time. On an average afternoon rush, 4.4 of the 10 bus routes it ranked highest
had a delay. Ten random routes would give 1.8.

A plain average of past delays does that nearly as well, because the bad routes
are bad most days. The difference is the weather. When at least 5 cm of snow had
fallen in the last 24 hours, there were 61% more bus delays than the average
expected. The forecast had said 40% more, a day ahead.
