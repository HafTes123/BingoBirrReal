const jwt = require('jsonwebtoken');
const User = require('./models/User');
const Game = require('./models/Game');

const activeGames = {}; // roomId -> game state (in-memory for real-time)

function setupSocketHandlers(io) {
  io.on('connection', async (socket) => {
    console.log(`🔌 New socket: ${socket.id}`);

    // ─── Authenticate via token ───
    let user = null;
    const token = socket.handshake.auth?.token || '';
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      user = await User.findById(decoded.id);
    } catch {}

    socket.on('join_game', async (roomId) => {
      socket.join(roomId);
      console.log(`  ➜ Joined room: ${roomId}`);

      // Load from DB or cache
      if (!activeGames[roomId]) {
        const game = await Game.findById(roomId);
        if (game) {
          activeGames[roomId] = {
            calledNumbers: game.calledNumbers || [],
            currentNumber: game.currentNumber,
            ballPool: Array.from({ length: game.ballCount || 75 }, (_, i) => i + 1).sort(() => Math.random() - 0.5),
          };
        }
      }

      const state = activeGames[roomId];
      if (state) {
        socket.emit('game_state', {
          calledNumbers: state.calledNumbers,
          currentNumber: state.currentNumber,
        });
      }
    });

    // ─── Admin calls a number ───
    socket.on('call_number', async ({ roomId }) => {
      if (!user || (user.role !== 'admin' && user.role !== 'superadmin')) return;

      const game = await Game.findById(roomId);
      if (!game || game.status !== 'playing') return;

      if (!activeGames[roomId]) {
        activeGames[roomId] = { calledNumbers: [], ballPool: Array.from({ length: game.ballCount || 75 }, (_, i) => i + 1).sort(() => Math.random() - 0.5) };
      }

      const state = activeGames[roomId];
      if (state.ballPool.length === 0) return;

      const number = state.ballPool.pop();
      state.calledNumbers.push(number);
      state.currentNumber = number;

      // Save to DB
      game.calledNumbers = state.calledNumbers;
      game.currentNumber = number;
      if (state.ballPool.length === 0) game.status = 'finished';
      await game.save();

      // Broadcast to all players in the room
      io.to(roomId).emit('number_called', {
        number,
        calledNumbers: state.calledNumbers,
        remaining: state.ballPool.length,
      });
    });

    // ─── Player claims BINGO ───
    socket.on('claim_bingo', async ({ roomId, cardId }) => {
      if (!user) return;

      const game = await Game.findById(roomId);
      if (!game || game.status !== 'playing') return;

      // TODO: Verify card winning pattern on server
      io.to(roomId).emit('game_won', {
        winnerId: user._id.toString(),
        winnerName: user.name,
        cardId,
        prize: game.gameType === 'fixed' ? game.fixedPrize : Math.floor(game.totalCardsSold * game.cardPrice * (game.poolPercent / 100)),
      });

      game.status = 'finished';
      await game.save();
    });

    // ─── Admin controls ───
    socket.on('admin_start', async (roomId) => {
      if (!user || (user.role !== 'admin' && user.role !== 'superadmin')) return;
      await Game.findByIdAndUpdate(roomId, { status: 'playing' });
      if (!activeGames[roomId] || !activeGames[roomId].ballPool?.length) {
        const game = await Game.findById(roomId);
        activeGames[roomId] = {
          calledNumbers: [],
          ballPool: Array.from({ length: game.ballCount || 75 }, (_, i) => i + 1).sort(() => Math.random() - 0.5),
        };
      }
      io.to(roomId).emit('admin_status_changed', { status: 'playing' });
    });

    socket.on('admin_pause', async (roomId) => {
      if (!user || (user.role !== 'admin' && user.role !== 'superadmin')) return;
      await Game.findByIdAndUpdate(roomId, { status: 'paused' });
      io.to(roomId).emit('admin_status_changed', { status: 'paused' });
    });

    socket.on('admin_resume', async (roomId) => {
      if (!user || (user.role !== 'admin' && user.role !== 'superadmin')) return;
      await Game.findByIdAndUpdate(roomId, { status: 'playing' });
      io.to(roomId).emit('admin_status_changed', { status: 'playing' });
    });

    socket.on('admin_stop', async (roomId) => {
      if (!user || (user.role !== 'admin' && user.role !== 'superadmin')) return;
      await Game.findByIdAndUpdate(roomId, { status: 'finished' });
      io.to(roomId).emit('admin_status_changed', { status: 'finished' });
    });

    socket.on('disconnect', () => {
      console.log(`🔌 Disconnected: ${socket.id}`);
    });
  });
}

module.exports = { setupSocketHandlers };
