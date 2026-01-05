import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPlus, 
  faList, 
  faDesktop, 
  faUsers, 
  faChartBar,
  faToolbox 
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const QuickActions = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Define actions based on user role
  const getActionsForRole = () => {
    const commonActions = [
      {
        name: 'Submit Ticket',
        description: 'Report an IT issue',
        icon: faPlus,
        onClick: () => navigate('/tickets/new'),
        color: 'bg-red-500 hover:bg-red-600',
        primary: true
      },
      {
        name: 'View Tickets',
        description: 'See all tickets',
        icon: faList,
        onClick: () => navigate('/tickets'),
        color: 'bg-blue-500 hover:bg-blue-600'
      }
    ];

    if (user?.role === 'EndUser') {
      return [
        ...commonActions,
        {
          name: 'My Assets',
          description: 'View assigned devices',
          icon: faDesktop,
          onClick: () => navigate('/assets/my-assets'),
          color: 'bg-green-500 hover:bg-green-600'
        }
      ];
    }

    if (user?.role === 'Technician') {
      return [
        ...commonActions,
        {
          name: 'All Assets',
          description: 'Manage all assets',
          icon: faDesktop,
          onClick: () => navigate('/assets'),
          color: 'bg-green-500 hover:bg-green-600'
        },
        {
          name: 'Asset Registration',
          description: 'Register new assets',
          icon: faToolbox,
          onClick: () => navigate('/assets/register'),
          color: 'bg-purple-500 hover:bg-purple-600'
        }
      ];
    }

    if (user?.role === 'Admin') {
      return [
        ...commonActions,
        {
          name: 'All Assets',
          description: 'Manage all assets',
          icon: faDesktop,
          onClick: () => navigate('/assets'),
          color: 'bg-green-500 hover:bg-green-600'
        },
        {
          name: 'Manage Users',
          description: 'User administration',
          icon: faUsers,
          onClick: () => navigate('/users'),
          color: 'bg-indigo-500 hover:bg-indigo-600'
        },
        {
          name: 'Reports',
          description: 'View system reports',
          icon: faChartBar,
          onClick: () => navigate('/reports'),
          color: 'bg-yellow-500 hover:bg-yellow-600'
        }
      ];
    }

    return commonActions;
  };

  const actions = getActionsForRole();

  return (
    <div>
      <h2 className="text-lg font-medium text-foreground mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {actions.map((action) => (
          <button
            key={action.name}
            onClick={action.onClick}
            className={`${action.color} ${
              action.primary ? 'col-span-1 sm:col-span-2 lg:col-span-1' : ''
            } text-white rounded-lg p-6 hover:shadow-lg transition-all duration-200 transform hover:scale-105 group text-left`}
          >
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FontAwesomeIcon 
                  icon={action.icon} 
                  className={`h-6 w-6 ${action.primary ? 'h-8 w-8' : ''}`}
                />
              </div>
              <div className="ml-4">
                <h3 className={`font-medium ${action.primary ? 'text-lg' : 'text-base'}`}>
                  {action.name}
                </h3>
                <p className={`mt-1 text-white/80 ${action.primary ? 'text-sm' : 'text-xs'}`}>
                  {action.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
