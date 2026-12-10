import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

const Dashboard = () => {
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        // Aapki dost ke backend controller mein event 'live_metrics' hai
        socket.on('live_metrics', (data) => {
            console.log("Live Data Received:", data);

            const newPoint = {
                time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                cpu: parseFloat(data.cpu_usage),
                ram: parseFloat(data.ram_usage)
            };

            setChartData((prevData) => {
                const updatedData = [...prevData, newPoint];
                return updatedData.slice(-10); 
            });
        });

        return () => socket.off('live_metrics');
    }, []);

    return (
        <div className="dashboard-container">
            <div className="header-title">
                <h1>Dashboard Overview</h1>
                <p>Live health and metrics of your active device</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Device Status</h3>
                    <div className="value" style={{color: chartData.length > 0 ? '#10b981' : '#6b7280'}}>
                        {chartData.length > 0 ? 'Online' : 'Waiting...'}
                    </div>
                    <div className="status">Live monitoring</div>
                </div>
                <div className="stat-card">
                    <h3>Current CPU</h3>
                    <div className="value" style={{color: '#3b82f6'}}>
                        {chartData.length > 0 ? chartData[chartData.length - 1].cpu : 0}%
                    </div>
                    <div className="status">Real-time usage</div>
                </div>
                <div className="stat-card">
                    <h3>Current RAM</h3>
                    <div className="value" style={{color: '#10b981'}}>
                        {chartData.length > 0 ? chartData[chartData.length - 1].ram : 0}%
                    </div>
                    <div className="status">Real-time usage</div>
                </div>
            </div>
            
            <div className="chart-container">
                <h2>System Resource Usage (Live)</h2>
                <div style={{ height: '350px' }}>
                    {chartData.length === 0 ? (
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#6b7280' }}>
                            <h3>Waiting for Agent data... (Ensure the agent is running)</h3>
                        </div>
                    ) : (
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}} />
                                <Line type="monotone" dataKey="cpu" stroke="#3b82f6" strokeWidth={3} dot={false} name="CPU %" isAnimationActive={false} />
                                <Line type="monotone" dataKey="ram" stroke="#10b981" strokeWidth={3} dot={false} name="RAM %" isAnimationActive={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;