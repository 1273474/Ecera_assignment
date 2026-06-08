import { useState, useEffect } from 'react';
import api from '../../services/api';
import DashboardLayout from '../../components/DashboardLayout';

const statusColors = {
  success: 'bg-green-100 text-green-700',
  failed: 'bg-red-100 text-red-700',
  pending: 'bg-yellow-100 text-yellow-700'
};

function ManagePayments() {
  const [data, setData] = useState({ payments: [], totalRevenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await api.get('/payments');
        setData(res.data);
      } catch (err) {
        console.error('failed to fetch payments');
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manage Payments</h1>
        <p className="text-gray-500 text-sm mt-1">All payment transactions on the platform.</p>
      </div>

      {/* revenue card */}
      <div className="bg-green-50 border border-green-100 rounded-xl p-5 mb-6 inline-block">
        <p className="text-sm text-green-700 font-medium">Total Revenue (Successful)</p>
        <p className="text-3xl font-bold text-green-800 mt-1">₹{data.totalRevenue?.toFixed(0)}</p>
      </div>

      {loading ? (
        <div className="text-gray-400">Loading...</div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-gray-600 font-medium">Student</th>
                <th className="px-4 py-3 text-left text-gray-600 font-medium">Course</th>
                <th className="px-4 py-3 text-left text-gray-600 font-medium">Amount</th>
                <th className="px-4 py-3 text-left text-gray-600 font-medium">Coupon</th>
                <th className="px-4 py-3 text-left text-gray-600 font-medium">Final</th>
                <th className="px-4 py-3 text-left text-gray-600 font-medium">Method</th>
                <th className="px-4 py-3 text-left text-gray-600 font-medium">Status</th>
                <th className="px-4 py-3 text-left text-gray-600 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {data.payments.map((p) => (
                <tr key={p._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-800">{p.userId?.name}</p>
                    <p className="text-xs text-gray-400">{p.userId?.email}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-700 max-w-xs truncate">{p.courseId?.title}</td>
                  <td className="px-4 py-3 text-gray-600">₹{p.amount}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {p.couponCode ? (
                      <span className="text-green-600 text-xs">{p.couponCode}</span>
                    ) : '-'}
                  </td>
                  <td className="px-4 py-3 font-semibold text-gray-900">₹{p.finalAmount}</td>
                  <td className="px-4 py-3 text-gray-600 capitalize">{p.paymentMethod}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColors[p.paymentStatus]}`}>
                      {p.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs">
                    {new Date(p.createdAt).toLocaleDateString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.payments.length === 0 && (
            <div className="text-center py-10 text-gray-400">No payments found.</div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}

export default ManagePayments;
