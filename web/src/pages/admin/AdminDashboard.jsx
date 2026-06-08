import { useState, useEffect } from 'react';
import api from '../../services/api';
import DashboardLayout from '../../components/DashboardLayout';
import StatCard from '../../components/StatCard';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard/admin-stats');
        setStats(res.data);
      } catch (err) {
        console.error('failed to fetch admin stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Platform overview and statistics.</p>
      </div>

      {loading ? (
        <div className="text-gray-400">Loading...</div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Students" value={stats?.totalUsers || 0} color="blue" />
          <StatCard title="Total Courses" value={stats?.totalCourses || 0} color="purple" />
          <StatCard title="Total Revenue" value={`₹${stats?.totalRevenue?.toFixed(0) || 0}`} color="green" />
          <StatCard title="Total Payments" value={stats?.totalPayments || 0} color="orange" />
        </div>
      )}
    </DashboardLayout>
  );
}

export default AdminDashboard;
