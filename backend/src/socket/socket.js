const { Server } = require("socket.io");

let io;

const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: "http://localhost:5173",
            methods: ["GET", "POST"]
        }
    });

    io.on("connection", (socket) => {
        console.log("🔌 Frontend connected to Socket:", socket.id);
    });
};

const getIO = () => {
    return io;
};

module.exports = { initSocket, getIO };