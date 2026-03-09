# FluxChat - Modern Random Chat Web App

A full-stack random chatting web app inspired by Omegle with a modern professional interface, glassmorphism styling, smooth animations, real-time matching and messaging.

## Tech Stack

- **Frontend:** React + Tailwind CSS + Framer Motion + Socket.io Client
- **Backend:** Node.js + Express + Socket.io
- **Database:** MongoDB + Mongoose
- **Auth:** JWT-based login/signup + Guest mode

## Folder Structure

```bash
random-chat-app/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── tailwind.config.js
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── socket/
│   │   └── index.js
│   ├── .env.example
│   └── package.json
└── package.json
```

## Features Delivered

- Landing page with animated gradient blobs and glassmorphism card
- Start chat as guest without login
- Optional login/signup modal
- Random user matchmaking queue with “Searching for partner...” status
- Realtime messaging with Socket.io
- Message bubbles with timestamps and smooth entry animation
- Typing indicator animation
- Skip/Next user and End Chat controls
- Report/Block control hooks
- Emoji quick insert
- Sound notification on new messages
- Dark/Light mode toggle
- Responsive mobile + desktop layout

## Run Locally

1. Install dependencies:
   ```bash
   npm run install:all
   ```
2. Start backend + frontend together:
   ```bash
   npm run dev
   ```
3. Open app:
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:5000`

## Environment Variables

Copy `server/.env.example` to `server/.env` and update values if needed.

## Notes

- Guest users are generated with random usernames and avatars.
- Authentication endpoints require MongoDB.
- Socket chat works even if MongoDB is unavailable.
