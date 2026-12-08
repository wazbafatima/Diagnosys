
const db = require('../config/db');

// 1. Create Ticket
exports.createTicket = async (req, res) => {
    try {
        const { device_id, diagnosis_id, assigned_to } = req.body;

        if (!device_id) {
            return res.status(400).json({
                message: 'Device ID required!'
            });
        }

        const [result] = await db.execute(
            `INSERT INTO tickets
            (device_id, diagnosis_id, assigned_to)
            VALUES (?, ?, ?)`,
            [
                device_id,
                diagnosis_id || null,
                assigned_to || null
            ]
        );

        res.status(201).json({
            message: 'Ticket created successfully!',
            ticket_id: result.insertId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Server error'
        });
    }
};


// 2. Get All Tickets
exports.getTickets = async (req, res) => {
    try {
        const [tickets] = await db.execute(
            `SELECT
                t.*,
                d.device_name,
                u.name AS technician_name,
                dg.issue
             FROM tickets t
             LEFT JOIN devices d ON t.device_id = d.id
             LEFT JOIN users u ON t.assigned_to = u.id
             LEFT JOIN diagnoses dg ON t.diagnosis_id = dg.id
             ORDER BY t.created_at DESC`
        );

        res.status(200).json({ tickets });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Server error'
        });
    }
};


// 3. Update Ticket Status
exports.updateTicket = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, assigned_to } = req.body;

        const allowedStatuses = [
            'OPEN',
            'IN_PROGRESS',
            'RESOLVED'
        ];

        if (status && !allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid ticket status!'
            });
        }

        if (!status && assigned_to === undefined) {
            return res.status(400).json({
                message: 'Nothing to update!'
            });
        }

        const updates = [];
        const values = [];

        if (status) {
            updates.push('status = ?');
            values.push(status);

            if (status === 'RESOLVED') {
                updates.push('resolved_at = CURRENT_TIMESTAMP');
            } else {
                updates.push('resolved_at = NULL');
            }
        }

        if (assigned_to !== undefined) {
            updates.push('assigned_to = ?');
            values.push(assigned_to || null);
        }

        values.push(id);

        const [result] = await db.execute(
            `UPDATE tickets SET ${updates.join(', ')} WHERE id = ?`,
            values
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Ticket not found!'
            });
        }

        res.status(200).json({
            message: 'Ticket updated successfully!'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Server error'
        });
    }
};


// 4. Delete Ticket
exports.deleteTicket = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.execute(
            'DELETE FROM tickets WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Ticket not found!'
            });
        }

        res.status(200).json({
            message: 'Ticket deleted successfully!'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Server error'
        });
    }
};
