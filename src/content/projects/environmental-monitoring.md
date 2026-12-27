---
title: 'Environmental Monitoring'
tagline: 'An Arduino sensor station in C++, with an SVD that finds the main pattern in room readings'
year: '2023 and 2026'
role: 'Personal project'
stack: ['C++', 'Arduino', 'Python', 'NumPy', 'SVD', 'Logistic regression']
featured: true
order: 6
repo: 'https://github.com/alireza-pakdaman/Environmental-Monitoring'
hue: 25
poster: '../../assets/images/environmental-monitoring.webp'
posterAlt: 'The station on a breadboard, next to a chart of office temperature over two days that is rebuilt from 5 of 90 components'
cardImage: '../../assets/images/environmental-monitoring-card.webp'
---

A small sensor station built on a **Mega 2560** board. It measures temperature,
humidity and light in a room, shows the readings on a display, and logs them on
a computer.

## How it works

- **C++ on the board:** takes a sample every 2 seconds and sends one clean row
  every 10. The median keeps out light spikes, and failed reads are skipped.
- **A clock module** stamps every row. The computer sets it over USB.
- **Python on the computer** finds the board, checks every row and adds it to a
  file.
- **SVD on public office readings:** half an hour of three sensors is 90
  numbers. A singular value decomposition turns them into 5 that keep 99.3% of
  the variation.
- **Is somebody in the room?** A logistic regression on those 5 numbers is right
  97 to 99% of the time. One light threshold does slightly better here, and the
  repository shows both.

## 2023 and 2026

I built the station in 2023. Its readings were lost with the laptop they were
on, so the analysis from 2026 uses public readings from an office. The code for
the board and the logger is also new from December 2026. It has not run on the
station yet.
