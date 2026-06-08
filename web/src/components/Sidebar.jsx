import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const studentLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/my-courses', label: 'My Courses' },
  { to: '/payment-history', label: 'Payment History' },
  { to: '/profile', label: 'Profile' },
  { to: '/courses', label: 'Browse Courses' }
];

const adminLinks = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/users', label: 'Manage Users' },
  { to: '/admin/courses', label: 'Manage Courses' },
  { to: '/admin/coupons', label: 'Manage Coupons' },
  { to: '/admin/payments', label: 'Manage Payments' }
];

function Sidebar() {
  const { user } = useAuth();
  const links = user?.role === 'admin' ? adminLinks : studentLinks;

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-gray-200 pt-4 flex-shrink-0">
      <div className="px-4 mb-6">
        <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Menu</p>
      </div>
      <nav className="flex flex-col gap-1 px-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
