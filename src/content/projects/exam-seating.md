---
title: 'Exam Seating'
tagline: 'Finds a seat for each student who needs extra time, a private room or a special desk for an exam'
year: '2025–2026'
role: 'Developer, as part of my job'
stack: ['Python', 'pandas', 'Flask', 'Excel']
featured: true
order: 3
repo: 'https://github.com/alireza-pakdaman/exam-seating'
hue: 160
poster: '../../assets/images/exam-seating.webp'
posterAlt: 'Seating plan by kind of room at 4 PM on a made-up exam day, with 108 seats taken'
cardImage: '../../assets/images/exam-seating-card.webp'
---

At Ontario Tech, students with accommodations like these write their exams at
the test centre. I built the program that works out who sits where, and staff
there have used it.

## How it works

- **Reads the test list** from Excel or CSV, and recognises the columns even
  when they are named differently.
- **Matches each student to a kind of room:** private rooms, workstations,
  offices, classrooms or open seats, 179 seats in all.
- **Never books a seat twice** for the same time, and uses it again when a test
  ends.
- **Shows the day** on a web page that refreshes every 30 seconds, and saves the
  schedule as a PDF.

The public repository has the first version: fixed column names, 169 seats, no
web page and no PDF. The picture shows its plan for a made-up day with 400
students: each square is a seat, each colour a kind of room, and the dark ones
are free.
