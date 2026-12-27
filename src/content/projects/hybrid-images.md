---
title: 'Hybrid Images'
tagline: 'Computer-vision technique blending two images across viewing distances'
year: '2025'
role: 'Computer vision coursework, taken further'
stack: ['Python', 'OpenCV', 'NumPy', 'Signal processing']
featured: true
order: 3
repo: 'https://github.com/alireza-pakdaman/hybrid_images'
hue: 200
---

A classic computer-vision build: hybrid images combine the low-frequency
components of one image with the high-frequency components of another, so the
picture you see **changes with viewing distance:** one face up close, a
different one from across the room.

## How it works

1. Keep the low frequencies of one image and the high frequencies of the other.
2. Line the two up, weight them, and add them into a single hybrid.
3. Choose between grayscale, luminance and colour modes in a small desktop
   tool (OpenCV and Tkinter).

I also tested how GPT-4o reads a dog-and-cat hybrid. In ten forced-choice
calls it named the close-up image (the cat) eight times and the distant one
(the dog) twice.
