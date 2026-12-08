
function analyzeMetrics(metrics) {
    const issues = [];

    if (metrics.cpu_usage > 85) {
        issues.push({
            issue: "High CPU Usage",
            cause: `CPU usage is ${metrics.cpu_usage}%`,
            recommendation: "Check applications consuming high CPU and close unnecessary tasks.",
            confidence: 90
        });
    }

    if (metrics.ram_usage > 90) {
        issues.push({
            issue: "High RAM Usage",
            cause: `RAM usage is ${metrics.ram_usage}%`,
            recommendation: "Close unused applications to free memory.",
            confidence: 90
        });
    }

    if (metrics.disk_usage > 85) {
        issues.push({
            issue: "Low Disk Space",
            cause: `Disk usage is ${metrics.disk_usage}%`,
            recommendation: "Remove unnecessary files to free disk space.",
            confidence: 95
        });
    }

    if (
        metrics.temperature !== null &&
        metrics.temperature !== undefined &&
        metrics.temperature > 80
    ) {
        issues.push({
            issue: "High Temperature",
            cause: `System temperature is ${metrics.temperature}°C`,
            recommendation: "Check system cooling and ventilation.",
            confidence: 85
        });
    }

    const averageUsage =
        metrics.cpu_usage * 0.30 +
        metrics.ram_usage * 0.35 +
        metrics.disk_usage * 0.35;

    const healthScore = Math.max(
        0,
        Math.round(100 - averageUsage)
    );

    return {
        healthScore,
        issues
    };
}

module.exports = { analyzeMetrics };
