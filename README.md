Solo Project by Shadi Barakat

This project is a real-time interactive polling application built using Node.js, Express, and Socket.io.
Multiple users can vote on a question simultaneously, and all clients see updates instantly without refreshing the page.

This fully satisfies the requirements for:

CSC 436 — Project 5: Real-Time Communication with Socket.io
(Completed as a solo project.)

🚀 Features
✔ Real-Time Communication

Votes update instantly across all connected clients using Socket.io.

✔ Socket.io Server

Handles connections and disconnections

Listens for vote_cast events

Broadcasts updated poll state using poll_state

✔ Client-Side Application

Renders poll question and options

Sends votes to the server

Updates results live with animated bars

✔ Clean UI

Modern layout with a simple, intuitive interface.

✔ Client-Side State Management

Poll state is tracked and re-rendered efficiently when new data arrives.

cd server
npm install
npm start
http://localhost:3000
