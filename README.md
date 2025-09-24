Book Quote Shorts - 
  A short-form book quote viewer built with React, Node.js, and MongoDB, inspired by social media "reels". Users can view, like, share, and add quotes. Fully responsive and interactive.

Features - 
  Display short quotes or snippets from books — one at a time (like a "reel").
  Navigate quotes with Prev / Next or Autoplay with pause/play.
  Smooth fade transitions between quotes.
  Like quotes with a heart icon ❤️.
  Share quotes via native share or copy to clipboard.
  Add new quotes using a modal form.
  Responsive and mobile-friendly.

Tech Stack - 
  Frontend: React.js, Bootstrap 5, Bootstrap Icons,
  Backend: Node.js, Express.js,
  Database: MongoDB,
  HTTP Requests: Axios (via ApiRequest.js),

Folder Structure:

book-quote-shorts/
│
├─  backend/
│   ├─ models/
│   │   └─ quotes.js          # MongoDB schema
│   ├─ routes/
│   │   └─ route.js           # API routes
│   ├─ controllers/
│   │   └─ userControl.js     # Controller methods (get, create, like)
│   ├─ index.js               # Express server setup
│   └─ package.json
│
├─  frontend/
│   ├─ src/
│   │   ├─ api/
│   │   │   └─ ApiRequest.js   # Axios API wrapper
│   │   ├─ components/
│   │   │   └─ Card.js         # Main quote viewer component
│   │   ├─ App.js
│   │   ├─ index.js
│   │   └─ index.css
│   ├─ public/
│   │   └─ index.html
│   └─ package.json
│
└── README.md
