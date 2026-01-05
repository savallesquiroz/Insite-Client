import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTicketAlt, 
  faDesktop, 
  faUser,
  faCheckCircle,
  faClock,
  faExclamationTriangle
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../contexts/AuthContext';

const RecentActivity = () => {
  const { user } = useAuth();

  // Mock data - in real app, this would come from API
  const getActivitiesForRole = () => {
    if (user?.role === 'EndUser') {
      return [
        {
          id: 1,
          type: 'ticket_created',
          title: 'Printer not responding',
          description: 'Submitted new ticket for office printer',
          time: '2 hours ago',
          icon: faTicketAlt,
          color: 'text-blue-600',
          bgColor: 'bg-blue-100'
        },
        {
          id: 2,
          type: 'ticket_updated',
          title: 'Laptop screen flickering',
          description: 'Technician updated ticket status to "In Progress"',
          time: '1 day ago',
          icon: faClock,
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-100'
        },
        {
          id: 3,
          type: 'ticket_resolved',
          title: 'Email sync issues',
          description: 'Ticket has been resolved',
          time: '3 days ago',
          icon: faCheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-100'
        },
        {
          id: 4,
          type: 'asset_assigned',
          title: 'New monitor assigned',
          description: 'Dell Monitor (ID: 882M) has been assigned to you',
          time: '1 week ago',
          icon: faDesktop,
          color: 'text-purple-600',
          bgColor: 'bg-purple-100'
        }
      ];
    }

    if (user?.role === 'Technician') {
      return [
        {
          id: 1,
          type: 'ticket_assigned',
          title: 'Network connectivity issues',
          description: 'New high-priority ticket assigned to you',
          time: '30 minutes ago',
          icon: faExclamationTriangle,
          color: 'text-red-600',
          bgColor: 'bg-red-100'
        },
        {
          id: 2,
          type: 'ticket_resolved',
          title: 'Software installation request',
          description: 'Successfully resolved ticket #TKT-1203',
          time: '2 hours ago',
          icon: faCheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-100'
        },
        {
          id: 3,
          type: 'asset_registered',
          title: 'Bulk asset registration',
          description: 'Registered 15 new laptops in the system',
          time: '1 day ago',
          icon: faDesktop,
          color: 'text-blue-600',
          bgColor: 'bg-blue-100'
        },
        {
          id: 4,
          type: 'ticket_updated',
          title: 'Printer maintenance',
          description: 'Updated ticket with resolution notes',
          time: '2 days ago',
          icon: faTicketAlt,
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-100'
        }
      ];
    }

    if (user?.role === 'Admin') {
      return [
        {
          id: 1,
          type: 'user_created',
          title: 'New user registered',
          description: 'John Doe added as Technician',
          time: '1 hour ago',
          icon: faUser,
          color: 'text-indigo-600',
          bgColor: 'bg-indigo-100'
        },
        {
          id: 2,
          type: 'system_alert',
          title: 'High ticket volume',
          description: '15 new tickets created in the last hour',
          time: '2 hours ago',
          icon: faExclamationTriangle,
          color: 'text-red-600',
          bgColor: 'bg-red-100'
        },
        {
          id: 3,
          type: 'asset_audit',
          title: 'Monthly asset audit',
          description: 'Completed asset audit for December',
          time: '1 day ago',
          icon: faDesktop,
          color: 'text-green-600',
          bgColor: 'bg-green-100'
        },
        {
          id: 4,
          type: 'ticket_resolved',
          title: 'System maintenance',
          description: 'Scheduled maintenance completed successfully',
          time: '3 days ago',
          icon: faCheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-100'
        }
      ];
    }

    return [];
  };

  const activities = getActivitiesForRole();

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
      </div>
      <div className="divide-y divide-gray-200">
        {activities.map((activity) => (
          <div key={activity.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start space-x-4">
              <div className={`flex-shrink-0 ${activity.bgColor} rounded-md p-2`}>
                <FontAwesomeIcon icon={activity.icon} className={`h-4 w-4 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {activity.title}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {activity.description}
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  {activity.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="px-6 py-3 bg-gray-50 rounded-b-lg">
        <button className="text-sm text-blue-600 hover:text-blue-500 font-medium">
          View all activity
        </button>
      </div>
    </div>
  );
};

export default RecentActivity;
