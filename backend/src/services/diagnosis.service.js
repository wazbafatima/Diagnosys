const db = require("../config/db");
const { analyzeMetrics } = require("./rules.service");

async function processDiagnosis(deviceId, metrics) {
    const result = analyzeMetrics(metrics);
    const connection = await db.getConnection();
    let ticketCreated = false;

    try {
        await connection.beginTransaction();
        const diagnosisIds = [];

        for (const issue of result.issues) {
            const [diagnosis] = await connection.execute(
                `INSERT INTO diagnoses (device_id, issue, cause, recommendation, confidence)
                 VALUES (?, ?, ?, ?, ?)`,
                [deviceId, issue.issue, issue.cause, issue.recommendation, issue.confidence]
            );
            const diagId = diagnosis.insertId;
            diagnosisIds.push(diagId);

            // Auto Create Alert
            await connection.execute(
                `INSERT INTO alerts (device_id, diagnosis_id, message, severity)
                 VALUES (?, ?, ?, ?)`,
                [deviceId, diagId, `${issue.issue}: ${issue.cause}`, 'HIGH']
            );
        }

        if (diagnosisIds.length > 0) {
            const [existingTickets] = await connection.execute(
                `SELECT id FROM tickets WHERE device_id = ? AND status IN ('OPEN', 'IN_PROGRESS') LIMIT 1`,
                [deviceId]
            );

            if (existingTickets.length === 0) {
                await connection.execute(
                    `INSERT INTO tickets (device_id, diagnosis_id) VALUES (?, ?)`,
                    [deviceId, diagnosisIds[0]]
                );
                ticketCreated = true;
            }
        }

        await connection.commit();
        return { healthScore: result.healthScore, issues: result.issues, ticketCreated };

    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}

module.exports = { processDiagnosis };