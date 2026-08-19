# Jating-Swipe-base-dating-site
A modern dating website built with HTML, CSS, and JavaScript. Users can create profiles, discover potential matches, explore interests, and interact through a clean and responsive interface. The site includes attractive profile cards, smooth animations, interactive features, and a user-friendly design for an enjoyable online dating experience.
# Jating!

Jating! is a swipe-based dating website prototype. It gives users a simple interface for discovering profiles, liking or passing on potential matches, viewing matches, and starting conversations.

## Features

- Landing page with sign-in and sign-up dialogs
- Homepage with featured profiles and site statistics
- Swipe-style profile browsing with Like and Pass actions
- Discover page with online dating and safety tips
- Matches page with sample matches and chat dialogs
- User profile page with profile details and posts
- Premium plan modal with Silver, Gold, and Platinum options
- Responsive navigation for smaller screens
- Client-side chat interactions

## Pages

| Page | File | Description |
| --- | --- | --- |
| Start | `start.html` | Landing page and login/sign-up dialog |
| Home | `homepage.html` | Featured profiles and site overview |
| Swipe | `swipe.html` | Browse profiles and like or pass |
| Matches | `matches.html` | View matches and open conversations |
| Discover | `discover.html` | Dating and online safety tips |
| Profile | `profile.html` | Sample user profile and posts |

## Getting Started

No build tools, package manager, or server-side setup is required.

1. Download or clone this repository.
2. Open `start.html` in a web browser.
3. Select **Homepage** or use **Click to Login** to explore the site.

For the most reliable browser behavior, serve the folder with a local static server. For example, if Python is installed:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000/start.html](http://localhost:8000/start.html).

## Project Structure

```text
.
├── assets/        # Site images and profile assets
├── css/           # Page stylesheets
├── scripts/       # Client-side JavaScript
├── discover.html
├── homepage.html
├── matches.html
├── profile.html
├── start.html
├── swipe.html
└── README.md
```

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## Current Scope

This project is a front-end demonstration. Authentication, profiles, matches, premium subscriptions, and chat messages are simulated locally in the browser. There is no database, real account system, payment processing, or live messaging service.

## Safety Note

The site includes safety guidance, but it should not be treated as a production-ready dating service. Never share sensitive personal or financial information with people you meet online.
