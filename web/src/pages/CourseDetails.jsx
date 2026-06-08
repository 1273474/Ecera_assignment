import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/useToast';
import Toast from '../components/Toast';

function CourseDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toasts, addToast } = useToast();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data);

        if (user) {
          const histRes = await api.get('/payments/history');
          const enrolled = histRes.data.some(
            p => p.courseId?._id === id && p.paymentStatus === 'success'
          );
          setIsEnrolled(enrolled);
        }
      } catch (err) {
        addToast('course not found', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    try {
      const res = await api.post('/coupons/validate', { code: couponCode });
      setDiscount(res.data);
      addToast(`Coupon applied! ${res.data.discountPercentage}% off`, 'success');
    } catch (err) {
      setDiscount(null);
      addToast(err.response?.data?.message || 'invalid coupon', 'error');
    } finally {
      setCouponLoading(false);
    }
  };

  const finalPrice = discount
    ? course?.price - (course?.price * discount.discountPercentage) / 100
    : course?.price;

  const handleMockPayment = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setPaymentLoading(true);
    try {
      // create order
      const orderRes = await api.post('/payments/create-order', {
        courseId: course._id,
        couponCode: discount?.code || '',
        paymentMethod: 'mock'
      });

      // verify (auto success for mock)
      await api.post('/payments/verify', {
        paymentId: orderRes.data.paymentId,
        paymentMethod: 'mock'
      });

      addToast('payment successful! you are now enrolled.', 'success');
      setIsEnrolled(true);
    } catch (err) {
      addToast(err.response?.data?.message || 'payment failed', 'error');
    } finally {
      setPaymentLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="text-center py-20 text-gray-400">Loading...</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="text-center py-20 text-gray-400">Course not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Toast toasts={toasts} />

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* left - course info */}
          <div className="md:col-span-2">
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
              {course.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mt-3 mb-2">{course.title}</h1>
            <p className="text-gray-600 mb-4">{course.description}</p>

            <div className="flex gap-6 text-sm text-gray-500 mb-6">
              <span>👨‍🏫 {course.instructorName}</span>
              {course.duration && <span>⏱ {course.duration}</span>}
            </div>

            <img
              src={course.thumbnail || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600'}
              alt={course.title}
              className="w-full rounded-xl object-cover h-64"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600';
              }}
            />
          </div>

          {/* right - enrollment card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 h-fit">
            <p className="text-3xl font-bold text-gray-900 mb-1">₹{course.price}</p>

            {isEnrolled ? (
              <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                <p className="text-green-700 font-semibold">✓ Already Enrolled</p>
              </div>
            ) : (
              <>
                {/* coupon */}
                <div className="mt-4">
                  <label className="text-sm font-medium text-gray-700 block mb-1">Apply Coupon</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="SAVE10"
                      className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 uppercase"
                    />
                    <button
                      onClick={applyCoupon}
                      disabled={couponLoading}
                      className="text-sm bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 disabled:opacity-60"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                {discount && (
                  <div className="mt-3 bg-green-50 rounded-lg px-3 py-2 text-sm text-green-700">
                    {discount.discountPercentage}% off applied!
                  </div>
                )}

                {/* pricing summary */}
                {discount && (
                  <div className="mt-3 text-sm">
                    <div className="flex justify-between text-gray-500">
                      <span>Original Price</span>
                      <span>₹{course.price}</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({discount.discountPercentage}%)</span>
                      <span>-₹{(course.price - finalPrice).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-gray-900 border-t mt-2 pt-2">
                      <span>Total</span>
                      <span>₹{finalPrice.toFixed(0)}</span>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleMockPayment}
                  disabled={paymentLoading}
                  className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-60"
                >
                  {paymentLoading ? 'Processing...' : user ? `Enroll for ₹${finalPrice?.toFixed(0)}` : 'Login to Enroll'}
                </button>

                <p className="text-xs text-gray-400 text-center mt-2">Mock payment mode active</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
