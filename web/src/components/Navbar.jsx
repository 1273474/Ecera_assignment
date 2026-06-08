import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-50">
      <Link to="/" className="text-xl font-bold text-blue-600">
        LearnHub
      </Link>

      <div className="flex items-center gap-4">
        <Link to="/courses" className="text-gray-600 hover:text-blue-600 text-sm font-medium">
          Courses
        </Link>

        {!user ? (
          <div className="flex gap-2">
            <Link to="/login" className="text-sm text-gray-600 hover:text-blue-600 font-medium">
              Login
            </Link>
            <Link
              to="/register"
              className="text-sm bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700"
            >
              Sign Up
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
              className="text-sm text-gray-600 hover:text-blue-600 font-medium"
            >
              Dashboard
            </Link>
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium capitalize">
              {user.role}
            </span>
            <span className="text-sm text-gray-700 font-medium">{user.name}</span>
            <button
              onClick={handleLogout}
              className="text-sm text-red-500 hover:text-red-700 font-medium"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
