
const db = require('../config/db');

// Create Alert
exports.createAlert = async (req, res) => {
    try {
        const {
            device_id,
            diagnosis_id,
            message,
            severity
        } = req.body;

        if (!device_id || !message) {
            return res.status(400).json({
                message: 'Device ID aur message required hain!'
            });
        }

        const [result] = await db.execute(
            `INSERT INTO alerts
            (device_id, diagnosis_id, message, severity)
            VALUES (?, ?, ?, ?)`,
            [
                device_id,
                diagnosis_id || null,
                message,
                severity || 'MEDIUM'
            ]
        );

        res.status(201).json({
            message: 'Alert created successfully!',
            alert_id: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};


// Get All Alerts
exports.getAlerts = async (req, res) => {
    try {
        const [alerts] = await db.execute(
            `SELECT * FROM alerts
             ORDER BY created_at DESC`
        );

        res.status(200).json({
            alerts
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Server error'
        });
    }
};


// Update Alert Status
exports.updateAlert = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            'ACTIVE',
            'ACKNOWLEDGED',
            'RESOLVED'
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid alert status!'
            });
        }

        const [result] = await db.execute(
            'UPDATE alerts SET status = ? WHERE id = ?',
            [status, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Alert not found!'
            });
        }

        res.status(200).json({
            message: 'Alert status updated successfully!'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: 'Server error'
        });
    }
};
