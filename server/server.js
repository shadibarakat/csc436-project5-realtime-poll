// server/server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static client files
app.use(express.static(path.join(__dirname, "../client")));

// In memory poll state
let poll = {
  question: "Which operating system do you prefer?",
  options: [
    { id: 0, text: "Windows", votes: 0 },
    { id: 1, text: "macOS", votes: 0 },
    { id: 2, text: "Linux", votes: 0 }
  ],
  totalVotes: 0
};

io.on("connection", socket => {
  console.log("Client connected:", socket.id);

  // Send current poll state to the new client
  socket.emit("poll_state", poll);

  // Handle new vote
  socket.on("vote_cast", optionId => {
    const option = poll.options.find(o => o.id === optionId);
    if (option) {
      option.votes += 1;
      poll.totalVotes += 1;

      // Broadcast updated poll to all clients
      io.emit("poll_state", poll);
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
