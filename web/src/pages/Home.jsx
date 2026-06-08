import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Home() {
  const categories = [
    'Web Development', 'Data Structures', 'AI',
    'Machine Learning', 'Cloud', 'Other'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* hero */}
      <section className="bg-blue-600 text-white py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Learn New Skills Online</h1>
          <p className="text-blue-100 text-lg mb-8">
            Access high quality courses from expert instructors. Learn at your own pace.
          </p>
          <div className="flex gap-3 justify-center">
            <Link
              to="/courses"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50"
            >
              Browse Courses
            </Link>
            <Link
              to="/register"
              className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      {/* categories */}
      <section className="py-14 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/courses?category=${cat}`}
                className="bg-white border border-gray-200 rounded-xl p-5 text-center hover:border-blue-300 hover:shadow-sm transition-all"
              >
                <p className="font-semibold text-gray-800">{cat}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* features */}
      <section className="bg-white py-14 px-6 border-t border-gray-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-10">Why Choose LearnHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl mb-3">🎓</div>
              <h3 className="font-semibold text-gray-800 mb-2">Expert Instructors</h3>
              <p className="text-gray-500 text-sm">Learn from industry professionals with real world experience.</p>
            </div>
            <div>
              <div className="text-4xl mb-3">📱</div>
              <h3 className="font-semibold text-gray-800 mb-2">Learn Anywhere</h3>
              <p className="text-gray-500 text-sm">Access your courses on any device at any time.</p>
            </div>
            <div>
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="font-semibold text-gray-800 mb-2">Certificate</h3>
              <p className="text-gray-500 text-sm">Get a certificate on completing each course.</p>
            </div>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm">
        <p>© 2024 LearnHub. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
