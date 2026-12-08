const si = require('systeminformation');

async function collectMetrics() {
    try {
        const cpu = await si.currentLoad();
        const mem = await si.mem();
        const disk = await si.fsSize();
        const temp = await si.cpuTemperature();

        const cpu_usage = Number(cpu.currentLoad.toFixed(2));
        const ram_usage = Number(((mem.active / mem.total) * 100).toFixed(2));
        const disk_usage = disk.length > 0 ? Number(disk[0].use.toFixed(2)) : 0;
        const temperature = temp.main ? Number(temp.main.toFixed(2)) : null;

        return {
            cpu_usage,
            ram_usage,
            disk_usage,
            temperature
        };
    } catch (error) {
        console.error('Metrics collect karne mein error:', error);
        return null;
    }
}

module.exports = { collectMetrics };