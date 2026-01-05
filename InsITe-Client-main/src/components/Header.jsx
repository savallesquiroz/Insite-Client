import React, { useState } from 'react';
import { useLocation, NavLink, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faUser, faSignOutAlt, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const location = useLocation();

  // Smart navigation logic for Assets
  const handleAssetsClick = (e) => {
    e.preventDefault();
    if (user?.role === 'EndUser') {
      navigate('/assets/my-assets');
    } else if (user?.role === 'Technician' || user?.role === 'Admin') {
      navigate('/assets');
    } else {
      navigate('/assets/my-assets'); // Default fallback
    }
  };

  // Create base navigation with smart Assets link
  const baseNavigation = [
    { name: 'Dashboard', href: '/dashboard', onClick: null },
    { name: 'Tickets', href: '/tickets', onClick: null },
    { name: 'Assets', href: '#', onClick: handleAssetsClick }, // Smart handler
  ];

  // Add admin-specific navigation
  if (user?.role === 'Admin') {
    baseNavigation.push({ name: 'Users', href: '/users', onClick: null });
    baseNavigation.push({ name: 'Reports', href: '/reports', onClick: null });
  }

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  // Check if current path matches the assets section
  const isAssetsActive = () => {
    return location.pathname.startsWith('/assets') || location.pathname.startsWith('/itam');
  };

  return (
    <header className="bg-navbar shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo and Navigation */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-primary">InsITe</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:ml-6 md:flex md:space-x-8">
              {baseNavigation.map((item) => {
                if (item.onClick) {
                  // Special handling for Assets with custom onClick
                  return (
                    <button
                      key={item.name}
                      onClick={item.onClick}
                      className={`${
                        item.name === 'Assets' && isAssetsActive()
                          ? 'border-primary text-foreground_dark'
                          : 'border-transparent text-foreground hover:border-foreground_dark hover:text-foreground_dark'
                      } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 bg-transparent cursor-pointer`}
                    >
                      {item.name}
                    </button>
                  );
                } else {
                  // Regular NavLink for other items
                  return (
                    <NavLink
                      key={item.name}
                      to={item.href}
                      className={({ isActive }) =>
                        `${
                          isActive
                            ? 'border-primary text-foreground_dark'
                            : 'border-transparent text-foreground hover:border-foreground_dark hover:text-foreground_dark'
                        } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200`
                      }
                    >
                      {item.name}
                    </NavLink>
                  );
                }
              })}
            </nav>
          </div>

          {/* Right side items */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <button className="text-foreground hover:text-foreground_dark focus:outline-none focus:text-gray-500 transition duration-150 ease-in-out">
              <FontAwesomeIcon icon={faBell} className="h-5 w-5" />
            </button>

            {/* User dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                <span className="sr-only">Open user menu</span>
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                  <FontAwesomeIcon icon={faUser} className="h-4 w-4 text-white" />
                </div>
                <span className="ml-2 text-sm font-medium text-foreground hidden md:block">
                  {user?.email || 'User'}
                </span>
              </button>

              {/* Dropdown menu */}
              {showUserMenu && (
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-platform ring-1 ring-black ring-opacity-5 z-50">
                  <div className="py-1" role="menu">
                    <NavLink
                      to="/profile"
                      className="flex items-center px-4 py-2 text-sm text-foreground hover:bg-platform_hover"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <FontAwesomeIcon icon={faUser} className="mr-3 h-4 w-4" />
                      Profile
                    </NavLink>
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        handleLogout();
                      }}
                      className="flex items-center w-full px-4 py-2 text-sm text-foreground hover:bg-platform_hover"
                    >
                      <FontAwesomeIcon icon={faSignOutAlt} className="mr-3 h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-foreground_hover hover:bg-navbar_hover focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
              >
                <FontAwesomeIcon
                  icon={showMobileMenu ? faTimes : faBars}
                  className="h-6 w-6"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {showMobileMenu && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-navbar border-t border-gray-500">
              {baseNavigation.map((item) => {
                if (item.onClick) {
                  // Special handling for Assets
                  return (
                    <button
                      key={item.name}
                      onClick={(e) => {
                        item.onClick(e);
                        setShowMobileMenu(false);
                      }}
                      className={`${
                        item.name === 'Assets' && isAssetsActive()
                          ? 'bg-navbar_hover text-foreground'
                          : 'text-foreground hover:text-foreground_hover hover:bg-navbar_hover'
                      } block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200`}
                    >
                      {item.name}
                    </button>
                  );
                } else {
                  return (
                    <NavLink
                      key={item.name}
                      to={item.href}
                      className={({ isActive }) =>
                        `${
                          isActive
                            ? 'bg-navbar_hover text-foreground'
                            : 'text-foreground hover:text-foreground_hover hover:bg-navbar_hover'
                        } block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200`
                      }
                      onClick={() => setShowMobileMenu(false)}
                    >
                      {item.name}
                    </NavLink>
                  );
                }
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
