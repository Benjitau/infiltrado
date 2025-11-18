// backend/server.js

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = process.env.PORT || 3000;

// Placeholder for game state
let gameState = {
    players: {},
    // other game mechanics
};

// Socket.IO setup
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('joinGame', (playerData) => {
        gameState.players[socket.id] = playerData;
        // Handle player joining logic
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        delete gameState.players[socket.id];
        // Handle player leaving logic
    });

    // Other game events like move, action, etc.
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
