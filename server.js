const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let leaderboard = [];

io.on("connection", (socket) => {

  // send current leaderboard to new user
  socket.emit("updateLeaderboard", leaderboard);

  socket.on("submitScore", (data) => {

    leaderboard.push(data);

    leaderboard.sort((a,b)=>b.score-a.score);

    leaderboard = leaderboard.slice(0,20);

    io.emit("updateLeaderboard", leaderboard);

  });

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("Server running...");
});