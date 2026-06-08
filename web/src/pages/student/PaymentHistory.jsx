import { useState, useEffect } from 'react';
import api from '../../services/api';
import DashboardLayout from '../../components/DashboardLayout';

const statusColors = {
  success: 'bg-green-100 text-green-700',
  failed: 'bg-red-100 text-red-700',
  pending: 'bg-yellow-100 text-yellow-700'
};

function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await api.get('/payments/history');
        setPayments(res.data);
      } catch (err) {
        console.error('failed to fetch payment history');
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Payment History</h1>
        <p className="text-gray-500 text-sm mt-1">All your payment transactions.</p>
      </div>

      {loading ? (
        <div className="text-gray-400">Loading...</div>
      ) : payments.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <p className="text-gray-400">No payments found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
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
              {payments.map((p) => (
                <tr key={p._id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {p.courseId?.title || 'N/A'}
                  </td>
                  <td className="px-4 py-3 text-gray-600">₹{p.amount}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {p.couponCode ? (
                      <span className="text-green-600">{p.couponCode} (-₹{p.discountAmount})</span>
                    ) : '-'}
                  </td>
                  <td className="px-4 py-3 font-semibold text-gray-900">₹{p.finalAmount}</td>
                  <td className="px-4 py-3 text-gray-600 capitalize">{p.paymentMethod}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColors[p.paymentStatus]}`}>
                      {p.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">
                    {new Date(p.createdAt).toLocaleDateString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}

export default PaymentHistory;
