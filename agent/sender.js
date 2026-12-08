const axios = require('axios');
const config = require('./config');
const { addToBuffer, getFromBuffer, hasBufferedData } = require('./buffer');

async function sendMetrics(metrics) {
    try {
        const response = await axios.post(config.SERVER_URL, metrics, {
            headers: {
                'Content-Type': 'application/json',
                'x-agent-token': config.AGENT_TOKEN
            }
        });
        console.log('✅ Data sent:', metrics, '| Health Score:', response.data.diagnosis.healthScore);

        while (hasBufferedData()) {
            const oldData = getFromBuffer();
            await axios.post(config.SERVER_URL, oldData, {
                headers: { 'x-agent-token': config.AGENT_TOKEN }
            });
        }
    } catch (error) {
        console.error('❌ Server se connect nahi ho saka, data buffer mein save ho gaya:', error.message);
        addToBuffer(metrics);
    }
}

module.exports = { sendMetrics };