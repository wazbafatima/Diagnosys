const express = require('express');
const http = require('http');
const cors = require('cors');
require('dotenv').config();

const { initSocket } = require('./socket/socket');

const authRoutes = require('./routes/auth.routes');
const alertRoutes = require('./routes/alert.routes');
const deviceRoutes = require('./routes/device.routes');
const metricRoutes = require('./routes/metric.routes');
const ticketRoutes = require('./routes/ticket.routes');
const errorMiddleware = require('./middleware/error.middleware');

const app = express();
const server = http.createServer(app);
initSocket(server);

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'DiagnoSys Backend is running!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/metrics', metricRoutes);
app.use('/api/tickets', ticketRoutes);
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});