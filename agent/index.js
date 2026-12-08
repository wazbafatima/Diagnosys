const config = require('./config');
const { collectMetrics } = require('./collector');
const { sendMetrics } = require('./sender');

console.log('🚀 DiagnoSys Agent started...');

async function runAgent() {
    const metrics = await collectMetrics();
    if (metrics) {
        await sendMetrics(metrics);
    }
}

runAgent();
setInterval(runAgent, config.INTERVAL_MS);