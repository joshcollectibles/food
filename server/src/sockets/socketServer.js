export function setupSocket(io) {
  io.on('connection', (socket) => {
    socket.on('join', (room) => socket.join(room));
    socket.on('chat:message', (payload) => io.to(payload.room).emit('chat:message', payload));
    socket.on('booking:request', (payload) => io.to(payload.room).emit('booking:request', payload));
  });
}
