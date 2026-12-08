const db = require('../config/db');
const { processDiagnosis } = require('../services/diagnosis.service');
const { getIO } = require('../socket/socket');

exports.receiveMetrics = async (req, res) => {
    try {
        const agentToken = req.headers['x-agent-token'];
        const { cpu_usage, ram_usage, disk_usage, temperature } = req.body;

        if (!agentToken) {
            return res.status(401).json({ message: "API Key (Token) nahi mili!" });
        }

        const [devices] = await db.execute('SELECT id, device_name FROM devices WHERE agent_token = ?', [agentToken]);
        if (devices.length === 0) {
            return res.status(403).json({ message: "Invalid Device Token!" });
        }

        const device = devices[0];

        await db.execute(
            `INSERT INTO metrics (device_id, cpu_usage, ram_usage, disk_usage, temperature) VALUES (?, ?, ?, ?, ?)`,
            [device.id, cpu_usage, ram_usage, disk_usage, temperature]
        );

        await db.execute('UPDATE devices SET last_seen = CURRENT_TIMESTAMP, status = "online" WHERE id = ?', [device.id]);

        const diagnosis = await processDiagnosis(device.id, { cpu_usage, ram_usage, disk_usage, temperature });

        // Send live update via Socket.IO
        try {
            const io = getIO();
            io.emit('live_metrics', { device_id: device.id, device_name: device.device_name, cpu_usage, ram_usage, disk_usage, temperature, diagnosis });
        } catch (err) {
            console.log('Socket emit skipped:', err.message);
        }

        res.status(201).json({ message: "Metrics received successfully", diagnosis });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};