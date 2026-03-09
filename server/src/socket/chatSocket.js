const waitingQueue = [];
const partnerMap = new Map();
const userNames = new Map();

const cleanup = (socket) => {
  const partnerId = partnerMap.get(socket.id);
  if (partnerId) {
    partnerMap.delete(partnerId);
    partnerMap.delete(socket.id);
  }
};

export const setupChatSocket = (io) => {
  io.on('connection', (socket) => {
    socket.on('register', ({ username }) => {
      userNames.set(socket.id, username);
    });

    socket.on('find-partner', () => {
      cleanup(socket);
      const existing = waitingQueue.find((id) => id !== socket.id);
      if (existing) {
        const idx = waitingQueue.indexOf(existing);
        waitingQueue.splice(idx, 1);
        partnerMap.set(socket.id, existing);
        partnerMap.set(existing, socket.id);
        io.to(socket.id).emit('matched', { partnerName: userNames.get(existing) || 'Anonymous' });
        io.to(existing).emit('matched', { partnerName: userNames.get(socket.id) || 'Anonymous' });
      } else if (!waitingQueue.includes(socket.id)) {
        waitingQueue.push(socket.id);
        socket.emit('waiting');
      }
    });

    socket.on('typing', () => {
      const partner = partnerMap.get(socket.id);
      if (partner) io.to(partner).emit('partner-typing');
    });

    socket.on('message', (payload) => {
      const partner = partnerMap.get(socket.id);
      if (partner) io.to(partner).emit('message', payload);
    });

    socket.on('report-user', () => {
      socket.emit('waiting');
      socket.emit('partner-left');
      socket.emit('find-partner');
    });

    socket.on('disconnect', () => {
      const queueIdx = waitingQueue.indexOf(socket.id);
      if (queueIdx > -1) waitingQueue.splice(queueIdx, 1);
      const partner = partnerMap.get(socket.id);
      if (partner) io.to(partner).emit('partner-left');
      cleanup(socket);
      userNames.delete(socket.id);
    });
  });
};
