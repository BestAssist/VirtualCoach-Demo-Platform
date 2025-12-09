import React, { useEffect, useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { api } from '../services/api';
import { UsageStats, Session } from '../types';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<UsageStats>({
    totalMinutes: 0,
    totalSessions: 0,
    activeLicenses: 0,
    sessionsToday: 0,
  });
  const [sessions, setSessions] = useState<Session[]>([]);
  const [dailyData, setDailyData] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, sessionsData, dailyData] = await Promise.all([
          api.getUsageStats(),
          api.getSessions(),
          api.getDailyMetrics(),
        ]);
        setStats(statsData);
        setSessions(sessionsData);
        setDailyData(dailyData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="admin-dashboard">
      <h1>Admin Portal</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Minutes</h3>
          <p className="stat-value">{stats.totalMinutes}</p>
        </div>
        <div className="stat-card">
          <h3>Total Sessions</h3>
          <p className="stat-value">{stats.totalSessions}</p>
        </div>
        <div className="stat-card">
          <h3>Active Licenses</h3>
          <p className="stat-value">{stats.activeLicenses}</p>
        </div>
        <div className="stat-card">
          <h3>Sessions Today</h3>
          <p className="stat-value">{stats.sessionsToday}</p>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-card">
          <h3>Daily Training Minutes</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="minutes" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Sessions by Day</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sessions" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="sessions-table">
        <h3>Recent Sessions</h3>
        <table>
          <thead>
            <tr>
              <th>Session ID</th>
              <th>User ID</th>
              <th>Duration (min)</th>
              <th>Start Time</th>
              <th>Engagement</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <tr key={session.id}>
                <td>{session.id}</td>
                <td>{session.userId}</td>
                <td>{(session.duration / 60).toFixed(1)}</td>
                <td>{new Date(session.startTime).toLocaleString()}</td>
                <td>{(session.metrics.engagement * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

