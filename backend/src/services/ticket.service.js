
const db = require('../config/db');

// Check and Create Ticket
async function createTicketIfNeeded(
    connection,
    deviceId,
    diagnosisId
) {
    const [existingTickets] = await connection.execute(
        `SELECT id FROM tickets
         WHERE device_id = ?
         AND status IN ('OPEN', 'IN_PROGRESS')
         LIMIT 1`,
        [deviceId]
    );

    if (existingTickets.length > 0) {
        return {
            ticketCreated: false,
            message: 'Active ticket already exists'
        };
    }

    const [result] = await connection.execute(
        `INSERT INTO tickets
        (device_id, diagnosis_id)
        VALUES (?, ?)`,
        [deviceId, diagnosisId]
    );

    return {
        ticketCreated: true,
        ticketId: result.insertId,
        message: 'Ticket created successfully'
    };
}

// Get All Tickets
async function getAllTickets() {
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

    return tickets;
}

module.exports = {
    createTicketIfNeeded,
    getAllTickets
};
