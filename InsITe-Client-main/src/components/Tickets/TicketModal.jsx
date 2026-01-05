import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { getToken } from '../../utils/auth';
import QRCode from 'react-qr-code';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTimes,
  faUser,
  faClock,
  faExclamationTriangle,
  faCheckCircle,
  faSpinner,
  faPaperPlane,
} from '@fortawesome/free-solid-svg-icons';
import { formatDistanceToNow, format } from 'date-fns';

const TicketModal = ({ ticket, onClose, onUpdate, userRole, currentUser }) => {
  const [localTicket, setLocalTicket] = useState(ticket);
  const [newUpdate, setNewUpdate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  //const [selectedTicket, setSelectedTicket] = useState(null); //DL commented out

  useEffect(() => {
    setLocalTicket(ticket);
  }, [ticket]);

  const token = getToken();

  //DL - added
  const fetchTicket = async (ticketId) => {
    try {
      const res = await axios.get(`https://insite-server.onrender.com/api/tickets/${ticketId}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setLocalTicket(res.data);
      if (onUpdate) onUpdate(); // optional, if you want to notify parent
    } catch (error) {
      console.error('Failed to fetch ticket:', error);
    }
  };

  /*
   const fetchTicket = async (ticketId) => {
    const res = await axios.get(`https://insite-server.onrender.com/api/tickets/${ticketId}`, {
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    setSelectedTicket(res.data);
  };

  */
/*
  const fetchTicket = async () => {
    try {
      const res = await axios.get(
        `https://insite-server.onrender.com/api/tickets/${localTicket._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLocalTicket(res.data);
      if (onUpdate) onUpdate();
    } catch (err) {
      console.error('Failed to fetch ticket:', err);
    }
  };
*/
  const handleUpdate = () => {
    if (selectedTicket) {
      fetchTicket(selectedTicket._id);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open':
        return 'bg-blue-100 text-blue-800';
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'Closed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Open':
        return faClock;
      case 'In Progress':
        return faSpinner;
      case 'Closed':
        return faCheckCircle;
      default:
        return faClock;
    }
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'PPp');
    } catch {
      return 'Unknown';
    }
  };

  const formatRelativeDate = (dateString) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return 'Unknown';
    }
  };

  const canAddUpdates = () => {
    return (
      userRole === 'Admin' ||
      userRole === 'Technician' ||
      localTicket.createdBy?._id === currentUser?._id
    );
  };

  const handleAddUpdate = async (e) => {
    e.preventDefault();
    if (!newUpdate.trim()) return;

    setIsSubmitting(true);
    try {
      await axios.post(
        `https://insite-server.onrender.com/api/tickets/${localTicket._id}/updates`,
        { message: newUpdate },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewUpdate('');
      await fetchTicket(localTicket._id); //DL added
    } catch (err) {
      console.error('Failed to add update:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePriorityChange = async (e) => {
    const newPriority = e.target.value;
    try {
      await axios.put(
        `https://insite-server.onrender.com/api/tickets/${localTicket._id}`,
        { priority: newPriority },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await axios.post(
        `https://insite-server.onrender.com/api/tickets/${localTicket._id}/updates`,
        {
          message: `Priority changed to ${newPriority}.`,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await fetchTicket();
    } catch (err) {
      console.error('Failed to change priority:', err);
    }
  };

  const handleResolve = async () => {
    try {
      await axios.put(
        `https://insite-server.onrender.com/api/tickets/${localTicket._id}`,
        { status: 'Closed' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await axios.post(
        `https://insite-server.onrender.com/api/tickets/${localTicket._id}/updates`,
        {
          message: 'Ticket resolved.',
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await fetchTicket(localTicket._id);
      onClose();
    } catch (err) {
      console.error('Failed to resolve ticket:', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div
          className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
          onClick={onClose}
        ></div>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">Ticket Details</h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                <FontAwesomeIcon icon={faTimes} className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="px-6 py-6 max-h-[calc(100vh-200px)] overflow-y-auto">
            <div className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-2xl font-bold text-gray-900 pr-4">{localTicket.title}</h1>
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(
                      localTicket.priority
                    )}`}
                  >
                    {localTicket.priority === 'High' && (
                      <FontAwesomeIcon
                        icon={faExclamationTriangle}
                        className="mr-1 h-4 w-4"
                      />
                    )}
                    {localTicket.priority} Priority
                  </span>
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      localTicket.status
                    )}`}
                  >
                    <FontAwesomeIcon
                      icon={getStatusIcon(localTicket.status)}
                      className="mr-1 h-4 w-4"
                    />
                    {localTicket.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <span className="font-medium">Created by:</span>
                  <div className="flex items-center mt-1">
                    <FontAwesomeIcon icon={faUser} className="mr-2 h-4 w-4 text-gray-400" />
                    {localTicket.createdBy?.email || 'Unknown'}
                  </div>
                </div>
                {localTicket.assignedTo && (
                  <div>
                    <span className="font-medium">Assigned to:</span>
                    <div className="flex items-center mt-1">
                      <FontAwesomeIcon
                        icon={faUser}
                        className="mr-2 h-4 w-4 text-blue-500"
                      />
                      {localTicket.assignedTo.email}
                    </div>
                  </div>
                )}
                <div>
                  <span className="font-medium">Created:</span>
                  <div className="flex items-center mt-1">
                    <FontAwesomeIcon
                      icon={faClock}
                      className="mr-2 h-4 w-4 text-gray-400"
                    />
                    {formatDate(localTicket.createdAt)}
                  </div>
                </div>
                <div>
                  <span className="font-medium">Last updated:</span>
                  <div className="flex items-center mt-1">
                    <FontAwesomeIcon
                      icon={faClock}
                      className="mr-2 h-4 w-4 text-gray-400"
                    />
                    {formatRelativeDate(localTicket.updatedAt)}
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Description</h3>
              <div className="bg-gray-100 rounded-lg p-4">
                <p className="text-gray-800 whitespace-pre-wrap">{localTicket.description}</p>
              </div>
            </div>

            {/* QR Code */}
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-2">QR Code</h3>
              <div className="bg-gray-100 p-4 rounded-lg inline-block">
                <QRCode
                  value={`https://insite-client.onrender.com/tickets/${localTicket._id}`}
                  size={128}
                />
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Scan to view ticket
                </p>
              </div>
            </div>

            {/* Updates */}
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Updates ({localTicket.updates?.length || 0})
              </h3>
              {localTicket.updates?.length > 0 ? (
                <div className="space-y-4">
                  {localTicket.updates.map((update, index) => (
                    <div
                      key={index}
                      className="bg-white border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <FontAwesomeIcon
                            icon={faUser}
                            className="mr-2 h-4 w-4 text-gray-400"
                          />
                          <span className="font-medium text-gray-900">
                            {update.author?.email || 'Unknown'}
                          </span>
                        </div>
                        <span className="text-sm text-gray-500">
                          {formatRelativeDate(update.timestamp)}
                        </span>
                      </div>
                      <p className="text-gray-700 whitespace-pre-wrap">{update.message}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No updates yet.</p>
              )}
            </div>

            {/* Update form */}
            {canAddUpdates() && (
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Add Update & Change Priority
                </h3>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex flex-col w-full md:w-1/3">
                    <label className="text-sm font-medium mb-1">Change Priority</label>
                    <select
                      value={localTicket.priority}
                      onChange={handlePriorityChange}
                      className="border p-2 rounded"
                    >
                      <option value="">-- Select --</option>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>

                  <div className="flex-1">
                    <label className="text-sm font-medium mb-1 block">Add Update</label>
                    <form onSubmit={handleAddUpdate}>
                      <textarea
                        value={newUpdate}
                        onChange={(e) => setNewUpdate(e.target.value)}
                        rows={4}
                        placeholder="Add an update to this ticket..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md resize-none"
                      />
                      <div className="flex justify-between items-center mt-4">
                        <button
                          type="submit"
                          disabled={!newUpdate.trim() || isSubmitting}
                          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                        >
                          <FontAwesomeIcon icon={faPaperPlane} className="mr-2 h-4 w-4" />
                          {isSubmitting ? 'Adding...' : 'Add Update'}
                        </button>
                        {localTicket.status !== 'Closed' && (
                          <button
                            type="button"
                            onClick={handleResolve}
                            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                          >
                            Resolve Ticket
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketModal;
