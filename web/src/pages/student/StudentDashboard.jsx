import { useState, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../components/DashboardLayout';
import StatCard from '../../components/StatCard';
import { Link } from 'react-router-dom';

function StudentDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard/student-stats');
        setStats(res.data);
      } catch (err) {
        console.error('failed to fetch stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Hello, {user?.name} 👋</h1>
        <p className="text-gray-500 text-sm mt-1">Here's your learning overview.</p>
      </div>

      {loading ? (
        <div className="text-gray-400">Loading...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <StatCard title="Enrolled Courses" value={stats?.purchasedCourses || 0} color="blue" />
            <StatCard title="Total Payments" value={stats?.totalPayments || 0} color="green" />
            <StatCard title="Total Spent" value={`₹${stats?.totalSpent?.toFixed(0) || 0}`} color="purple" />
          </div>

          {/* recent enrollments */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="font-semibold text-gray-800 mb-4">My Enrolled Courses</h2>
            {stats?.enrollments?.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-400 text-sm mb-3">You haven't enrolled in any course yet.</p>
                <Link to="/courses" className="text-blue-600 text-sm font-medium hover:underline">
                  Browse Courses
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {stats?.enrollments?.slice(0, 5).map((enrollment) => (
                  <div key={enrollment._id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <img
                      src={enrollment.courseId?.thumbnail || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=100'}
                      alt=""
                      className="w-12 h-12 rounded-lg object-cover"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=100' }}
                    />
                    <div>
                      <p className="font-medium text-sm text-gray-800">{enrollment.courseId?.title}</p>
                      <p className="text-xs text-gray-400">Enrolled</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default StudentDashboard;
