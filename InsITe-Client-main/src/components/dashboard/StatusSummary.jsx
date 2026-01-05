import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTicketAlt, 
  faDesktop, 
  faExclamationTriangle,
  faCheckCircle,
  faClock,
  faUsers
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../contexts/AuthContext';

const StatusSummary = () => {
  const { user } = useAuth();

  // Mock data - in real app, this would come from API
  const getStatsForRole = () => {
    if (user?.role === 'EndUser') {
      return [
        {
          name: 'My Open Tickets',
          value: '3',
          icon: faTicketAlt,
          color: 'text-blue-600',
          bgColor: 'bg-blue-100',
          change: '+1 from last week',
          changeType: 'increase'
        },
        {
          name: 'My Assets',
          value: '4',
          icon: faDesktop,
          color: 'text-green-600',
          bgColor: 'bg-green-100',
          change: 'No change',
          changeType: 'neutral'
        },
        {
          name: 'Avg Response Time',
          value: '2.3h',
          icon: faClock,
          color: 'text-purple-600',
          bgColor: 'bg-purple-100',
          change: '-0.5h from last month',
          changeType: 'decrease'
        }
      ];
    }

    if (user?.role === 'Technician') {
      return [
        {
          name: 'Assigned Tickets',
          value: '12',
          icon: faTicketAlt,
          color: 'text-blue-600',
          bgColor: 'bg-blue-100',
          change: '+3 from yesterday',
          changeType: 'increase'
        },
        {
          name: 'High Priority',
          value: '4',
          icon: faExclamationTriangle,
          color: 'text-red-600',
          bgColor: 'bg-red-100',
          change: '+2 from yesterday',
          changeType: 'increase'
        },
        {
          name: 'Resolved Today',
          value: '8',
          icon: faCheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-100',
          change: '+3 from yesterday',
          changeType: 'increase'
        },
        {
          name: 'Total Assets',
          value: '156',
          icon: faDesktop,
          color: 'text-purple-600',
          bgColor: 'bg-purple-100',
          change: '+5 this week',
          changeType: 'increase'
        }
      ];
    }

    if (user?.role === 'Admin') {
      return [
        {
          name: 'Total Tickets',
          value: '47',
          icon: faTicketAlt,
          color: 'text-blue-600',
          bgColor: 'bg-blue-100',
          change: '+12% from last month',
          changeType: 'increase'
        },
        {
          name: 'Active Assets',
          value: '289',
          icon: faDesktop,
          color: 'text-green-600',
          bgColor: 'bg-green-100',
          change: '+18 from last month',
          changeType: 'increase'
        },
        {
          name: 'System Users',
          value: '45',
          icon: faUsers,
          color: 'text-indigo-600',
          bgColor: 'bg-indigo-100',
          change: '+3 from last month',
          changeType: 'increase'
        },
        {
          name: 'Avg Resolution',
          value: '4.2h',
          icon: faClock,
          color: 'text-purple-600',
          bgColor: 'bg-purple-100',
          change: '-15% from last month',
          changeType: 'decrease'
        }
      ];
    }

    return [];
  };

  const stats = getStatsForRole();

  return (
    <div>
      <h2 className="text-lg font-medium text-foreground mb-4">Status Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className={`flex-shrink-0 ${stat.bgColor} rounded-md p-3`}>
                <FontAwesomeIcon icon={stat.icon} className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-500 truncate">{stat.name}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
            <div className="mt-4">
              <p className={`text-sm ${
                stat.changeType === 'increase' ? 'text-green-600' :
                stat.changeType === 'decrease' ? 'text-red-600' : 'text-gray-500'
              }`}>
                {stat.change}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatusSummary;
