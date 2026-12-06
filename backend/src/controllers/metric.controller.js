const db = require('../config/db');

exports.receiveMetrics = async (req, res) => {
    try {
        // Agent headers mein token bhejega
        const agentToken = req.headers['x-agent-token']; 
        const { cpu_usage, ram_usage, disk_usage, temperature } = req.body;

        if (!agentToken) {
            return res.status(401).json({ message: "API Key (Token) nahi mili!" });
        }

        // 1. Check karein ke device database mein hai ya nahi
        const [devices] = await db.execute('SELECT id FROM devices WHERE agent_token = ?', [agentToken]);
        
        if (devices.length === 0) {
            return res.status(403).json({ message: "Invalid Device Token!" });
        }

        const deviceId = devices[0].id;

        // 2. Data ko metrics table mein save karein
        const insertQuery = `INSERT INTO metrics (device_id, cpu_usage, ram_usage, disk_usage, temperature) VALUES (?, ?, ?, ?, ?)`;
        await db.execute(insertQuery, [deviceId, cpu_usage, ram_usage, disk_usage, temperature]);

        // 3. Device ka last_seen update karein
        await db.execute('UPDATE devices SET last_seen = CURRENT_TIMESTAMP, status = "online" WHERE id = ?', [deviceId]);

        // 4. Diagnosis Rule Check Karein (Agar problem ho to)
        // (Yahan hum simple rule laga rahe hain, baad mein isko alag file mein kar lenge)
        if (disk_usage > 85) {
            console.log(`⚠️ ALERT: Device ${deviceId} ki Disk ${disk_usage}% full hai!`);
            // Yahan hum aage chal kar diagnosis aur ticket ka code call karenge
        }

        res.status(201).json({ message: "Metrics received successfully ✅" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};