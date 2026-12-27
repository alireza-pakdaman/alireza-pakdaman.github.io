---
title: 'Hybrid Images'
tagline: 'Computer-vision technique blending two images across viewing distances'
year: '2025'
role: 'Computer vision coursework, taken further'
stack: ['Python', 'OpenCV', 'NumPy', 'Signal processing']
featured: true
order: 4
repo: 'https://github.com/alireza-pakdaman/hybrid_images'
hue: 200
poster: '../../assets/images/hybrid-images.webp'
posterAlt: 'A picture that reads CLOSE when it is large and FAR when it is small'
cardImage: '../../assets/images/hybrid-images-card.webp'
---

A classic computer-vision build: hybrid images combine the low-frequency
components of one image with the high-frequency components of another, so the
picture you see **changes with viewing distance:** one face up close, a
different one from across the room. The picture above is one of them: make it
small, or step back, and CLOSE turns into FAR.

## How it works

1. Keep the low frequencies of one image and the high frequencies of the other.
2. Line the two up, weight them, and add them into a single hybrid.
3. Choose between grayscale, luminance and colour modes in a small desktop
   tool (OpenCV and Tkinter).

I also tested how GPT-4o reads a dog-and-cat hybrid. In ten forced-choice
calls it named the close-up image (the cat) eight times and the distant one
(the dog) twice.
