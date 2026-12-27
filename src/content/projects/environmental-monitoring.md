---
title: 'Environmental Monitoring System'
tagline: 'An Arduino sensor station in C++, with SVD and machine learning on its readings'
year: '2023'
role: 'Personal project'
stack: ['C++', 'Arduino', 'Python', 'SVD', 'Machine learning']
featured: true
order: 6
repo: 'https://github.com/alireza-pakdaman/Environmental-Monitoring'
hue: 25
---

A small sensor station built on an **Arduino Mega**. It measures temperature,
humidity and light in a room, shows the readings on a display, and sends them
to a computer.

## How it works

- **C++ on the board:** reads a DHT11 temperature and humidity sensor and a
  light sensor, and sorts the light level into low, medium and high.
- **A clock module** stamps every reading with the date and time.
- **A 16-character display** shows the current values.
- **Python on the computer:** a short script reads each line over USB and adds
  it to a file.
- **SVD and machine learning on the readings:** SVD separates the main pattern
  from the noise, and models are trained on the reduced data. This part is not
  in the public repository.
