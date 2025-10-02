const express = require('express');
const { v4: uuidV4 } = require('uuid');
const app = express();
const server = require('http').Server(app);
const io = require('socket.io')(server);

app.set('view engine', 'ejs');
app.use(express.static('public'));

// Route: generate a room
app.get('/', (req, res) => {
    res.redirect(`/${uuidV4()}`);
});

// Route: render room
app.get('/:room', (req, res) => {
    res.render('index', { RoomId: req.params.room });
});

// Socket.io handling
io.on('connection', socket => {
    socket.on('join-room', (roomId, userId) => {
        socket.join(roomId);
        socket.to(roomId).broadcast.emit('user-connected', userId);

        // When user disconnects
        socket.on('disconnect', () => {
            socket.to(roomId).broadcast.emit('user-disconnected', userId);
        });
    });
});

server.listen(4000, () => {
    console.log("Server running on http://localhost:4000");
});
