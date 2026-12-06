const db = require('../config/db');
const crypto = require('crypto'); // Khud ki API Key (Token) banane ke liye

exports.registerDevice = async (req, res) => {
    try {
        const { device_name, os, group_name } = req.body;

        if (!device_name) {
            return res.status(400).json({ message: "Device name zaroori hai!" });
        }

        // 1. Khud ki API Key generate karein (jaise: a1b2c3d4-e5f6...)
        const agent_token = crypto.randomUUID();

        // 2. Database mein save karein
        const query = 'INSERT INTO devices (device_name, os, group_name, agent_token) VALUES (?, ?, ?, ?)';
        await db.execute(query, [device_name, os, group_name || 'General', agent_token]);

        // 3. Response bhejein
        res.status(201).json({
            message: "Device successfully register ho gaya! ✅",
            agent_token: agent_token 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};