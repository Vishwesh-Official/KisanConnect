
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Home,
  CloudSun,
  Sprout,
  Store,
  MessageCircle,
  User,
  Bell,
  Search,
  LogOut,
} from 'lucide-react';

import './FarmerLayout.css';

const navigationItems = [
  { label: 'Home', path: '/dashboard', icon: Home },
  { label: 'Weather', path: '/weather', icon: CloudSun },
  { label: 'Crops', path: '/crops', icon: Sprout },
  { label: 'Mandi', path: '/mandi', icon: Store },
  { label: 'Assistant', path: '/assistant', icon: MessageCircle },
];

function FarmerLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('farmer');

    navigate('/login', { replace: true });
  };

  return (
    <div className="farmer-app">
      <header className="farmer-header">
        <div className="farmer-header-brand">
          <Sprout size={25} />
          <span>KisanConnect</span>
        </div>

        <div className="farmer-header-actions">
          <button type="button" aria-label="Search" title="Search">
            <Search size={21} />
          </button>

          <button type="button" aria-label="Notifications" title="Notifications">
            <Bell size={21} />
          </button>

          <button type="button" aria-label="Profile" title="Profile">
            <User size={21} />
          </button>

          <button
            type="button"
            aria-label="Logout"
            title="Logout"
            onClick={handleLogout}
          >
            <LogOut size={21} />
          </button>
        </div>
      </header>

      <aside className="farmer-sidebar">
        <p className="farmer-nav-heading">MAIN MENU</p>

        <nav>
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/dashboard'}
                className={({ isActive }) =>
                  isActive ? 'farmer-nav-link active' : 'farmer-nav-link'
                }
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <main className="farmer-main">
        <Outlet />
      </main>

      <nav className="farmer-bottom-nav" aria-label="Mobile navigation">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) =>
                isActive ? 'farmer-bottom-link active' : 'farmer-bottom-link'
              }
            >
              <Icon size={21} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export default FarmerLayout;
