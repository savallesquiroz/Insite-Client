import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser, 
  faClock, 
  faExclamationTriangle,
  faCheckCircle,
  faSpinner
} from '@fortawesome/free-solid-svg-icons';
import { formatDistanceToNow } from 'date-fns';

const TicketCard = ({ ticket, onClick, userRole }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'bg-blue-100 text-blue-800';
      case 'In Progress': return 'bg-yellow-100 text-yellow-800';
      case 'Closed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Open': return faClock;
      case 'In Progress': return faSpinner;
      case 'Closed': return faCheckCircle;
      default: return faClock;
    }
  };

  const formatDate = (dateString) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch (error) {
      return 'Unknown';
    }
  };

  // 🔁 This wrapper preserves teammate’s onClick OR uses a Link if not provided
  const Wrapper = ({ children }) =>
    onClick ? (
      <div onClick={() => onClick(ticket)} className="cursor-pointer">
        {children}
      </div>
    ) : (
      <Link to={`/tickets/${ticket.id}`} className="block">
        {children}
      </Link>
    );

  return (
    <Wrapper>
      <div className="bg-platform border border-platform rounded-lg p-6 hover:shadow-md transition-shadow hover:border-gray-300">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            {/* Header Row */}
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-medium text-foreground truncate pr-4">
                {ticket.title}
              </h3>
              <div className="flex items-center space-x-2 flex-shrink-0">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(ticket.priority)}`}>
                  {ticket.priority === 'High' && <FontAwesomeIcon icon={faExclamationTriangle} className="mr-1 h-3 w-3" />}
                  {ticket.priority}
                </span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                  <FontAwesomeIcon icon={getStatusIcon(ticket.status)} className="mr-1 h-3 w-3" />
                  {ticket.status}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-foreground text-sm mb-4 line-clamp-2">
              {ticket.description}
            </p>

            {/* Meta Information */}
            <div className="flex items-center justify-between text-sm text-foreground_dark">
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <FontAwesomeIcon icon={faUser} className="mr-1 h-3 w-3" />
                  <span>Created by {ticket.createdBy?.email || 'Unknown'}</span>
                </div>
                {ticket.assignedTo && userRole !== 'EndUser' && (
                  <div className="flex items-center">
                    <FontAwesomeIcon icon={faUser} className="mr-1 h-3 w-3 text-blue-500" />
                    <span>Assigned to {ticket.assignedTo.email}</span>
                  </div>
                )}
                {ticket.involvedUsers && ticket.involvedUsers.length > 0 && (
                  <div className="flex items-center">
                    <FontAwesomeIcon icon={faUser} className="mr-1 h-3 w-3 text-green-500" />
                    <span>{ticket.involvedUsers.length} involved</span>
                  </div>
                )}
              </div>

              <div className="text-right">
                <div className="flex items-center">
                  <FontAwesomeIcon icon={faClock} className="mr-1 h-3 w-3" />
                  <span>Created {formatDate(ticket.createdAt)}</span>
                </div>
                {ticket.updatedAt !== ticket.createdAt && (
                  <div className="text-xs text-gray-400 mt-1">
                    Updated {formatDate(ticket.updatedAt)}
                  </div>
                )}
              </div>
            </div>

            {/* Updates Count */}
            {ticket.updates && ticket.updates.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <span className="text-xs text-gray-500">
                  {ticket.updates.length} update{ticket.updates.length !== 1 ? 's' : ''}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default TicketCard;