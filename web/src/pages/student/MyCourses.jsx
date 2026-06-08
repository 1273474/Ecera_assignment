import { useState, useEffect } from 'react';
import api from '../../services/api';
import DashboardLayout from '../../components/DashboardLayout';
import { Link } from 'react-router-dom';

function MyCourses() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        const res = await api.get('/dashboard/student-stats');
        setEnrollments(res.data.enrollments || []);
      } catch (err) {
        console.error('failed to fetch enrollments');
      } finally {
        setLoading(false);
      }
    };
    fetchEnrollments();
  }, []);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
        <p className="text-gray-500 text-sm mt-1">Courses you have enrolled in.</p>
      </div>

      {loading ? (
        <div className="text-gray-400">Loading...</div>
      ) : enrollments.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <p className="text-gray-400 mb-4">You haven't enrolled in any course yet.</p>
          <Link
            to="/courses"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm hover:bg-blue-700"
          >
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {enrollments.map((enrollment) => (
            <div key={enrollment._id} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <img
                src={enrollment.courseId?.thumbnail || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400'}
                alt={enrollment.courseId?.title}
                className="w-full h-36 object-cover"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400' }}
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-sm">{enrollment.courseId?.title}</h3>
                <p className="text-xs text-green-600 mt-1">✓ Enrolled</p>
                <Link
                  to={`/courses/${enrollment.courseId?._id}`}
                  className="mt-3 block text-center text-sm bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100"
                >
                  View Course
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}

export default MyCourses;
