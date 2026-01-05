// File location: src/pages/TicketDetailPage.jsx
// This file completely replaces the existing TicketDetailPage.jsx

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faSpinner, faPaperPlane, faUser, faClock } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../contexts/AuthContext';
import { updateTicket, addTicketUpdate } from '../contexts/TicketContext';
import Header from '../components/Header';

const TicketDetailPage = () => {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newUpdate, setNewUpdate] = useState('');
  const [newUser, setNewUser] = useState('');
  const [newPriority, setNewPriority] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Defensive check - if ticketId is "new", redirect to create page
    if (ticketId === 'new') {
      navigate('/tickets/new');
      return;
    }

    fetchTicket();
  }, [ticketId, navigate]);

  const fetchTicket = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Fetch ticket from API
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"}/tickets/${ticketId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) {
        if (response.status === 404) {
          setTicket(null);
        } else {
          throw new Error('Failed to fetch ticket');
        }
      } else {
        const ticketData = await response.json();
        setTicket(ticketData);
        setNewPriority(ticketData.priority);
      }
    } catch (err) {
      console.error('Error fetching ticket:', err);
      setError('Failed to load ticket. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddUpdate = async (e) => {
    e.preventDefault();
    if (!newUpdate.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await addTicketUpdate(ticketId, newUpdate);
      setNewUpdate('');
      // Refresh ticket data to show new update
      await fetchTicket();
    } catch (err) {
      console.error('Error adding update:', err);
      setError('Failed to add update. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddUser = async () => {
    if (!newUser.trim()) return;

    try {
      const updatedTicket = {
        ...ticket,
        involvedUsers: [...ticket.involvedUsers, newUser]
      };
      
      await updateTicket(ticketId, { involvedUsers: updatedTicket.involvedUsers });
      setNewUser('');
      await fetchTicket();
    } catch (err) {
      console.error('Error adding user:', err);
      setError('Failed to add user. Please try again.');
    }
  };

  const handleChangePriority = async () => {
    if (!newPriority || newPriority === ticket.priority) return;

    try {
      await updateTicket(ticketId, { priority: newPriority });
      await fetchTicket();
    } catch (err) {
      console.error('Error changing priority:', err);
      setError('Failed to change priority. Please try again.');
    }
  };

  const handleCloseTicket = async () => {
    try {
      await updateTicket(ticketId, { status: 'Closed' });
      await fetchTicket();
    } catch (err) {
      console.error('Error closing ticket:', err);
      setError('Failed to close ticket. Please try again.');
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const canEditTicket = () => {
    return user?.role === 'Admin' || user?.role === 'Technician' || 
           (user?.role === 'EndUser' && ticket?.createdBy?._id === user?._id);
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <FontAwesomeIcon icon={faSpinner} className="animate-spin h-8 w-8 text-blue-600 mb-4" />
            <p className="text-gray-600">Loading ticket...</p>
          </div>
        </div>
      </>
    );
  }

  if (!ticket) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Ticket Not Found</h1>
            <p className="text-gray-600 mb-6">The ticket you're looking for doesn't exist or has been removed.</p>
            <button
              onClick={() => navigate('/tickets')}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="mr-2 h-4 w-4" />
              Back to Tickets
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Back Button */}
          <button
            onClick={() => navigate('/tickets')}
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="mr-2 h-4 w-4" />
            Back to Tickets
          </button>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
              {error}
            </div>
          )}

          {/* Ticket Details */}
          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {ticket.title}
                </h1>
                <p className="text-gray-600 mb-4">
                  Created by: {ticket.createdBy?.email || 'Unknown'} • {formatDate(ticket.createdAt)}
                </p>
                <p className="text-gray-800 leading-relaxed">
                  {ticket.description}
                </p>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                  {ticket.priority} Priority
                </span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                  {ticket.status}
                </span>
              </div>
            </div>
          </div>

          {/* Updates Section */}
          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Updates & Comments</h2>
            
            <div className="space-y-4 mb-6">
              {ticket.updates && ticket.updates.length > 0 ? (
                ticket.updates.map((update, index) => (
                  <div key={index} className="border-l-4 border-blue-200 pl-4 py-2">
                    <div className="flex items-center space-x-2 mb-1">
                      <FontAwesomeIcon icon={faUser} className="h-3 w-3 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">
                        {update.author?.email || 'System'}
                      </span>
                      <FontAwesomeIcon icon={faClock} className="h-3 w-3 text-gray-400" />
                      <span className="text-sm text-gray-500">
                        {formatDate(update.timestamp)}
                      </span>
                    </div>
                    <p className="text-gray-700">{update.message}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 italic">No updates yet.</p>
              )}
            </div>
            
            {canEditTicket() && (
              <form onSubmit={handleAddUpdate} className="space-y-4">
                <textarea
                  value={newUpdate}
                  onChange={(e) => setNewUpdate(e.target.value)}
                  placeholder="Add an update..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={!newUpdate.trim() || isSubmitting}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FontAwesomeIcon icon={faPaperPlane} className="mr-2 h-4 w-4" />
                  {isSubmitting ? 'Adding...' : 'Add Update'}
                </button>
              </form>
            )}
          </div>

          {/* Management Section - Only for Technicians/Admins */}
          {(user?.role === 'Admin' || user?.role === 'Technician') && (
            <div className="bg-white shadow rounded-lg p-6 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Ticket Management</h2>
              
              {/* Involved Users Section */}
              <div className="mb-6">
                <h3 className="text-md font-medium text-gray-900 mb-2">Involved Users</h3>
                <div className="space-y-2 mb-4">
                  {ticket.involvedUsers && ticket.involvedUsers.length > 0 ? (
                    ticket.involvedUsers.map((userEmail, index) => (
                      <div key={index} className="bg-gray-50 p-2 rounded-md">
                        <p className="text-gray-900">{userEmail}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 italic">No additional users involved</p>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={newUser}
                    onChange={(e) => setNewUser(e.target.value)}
                    placeholder="Add email..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleAddUser}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                  >
                    Add User
                  </button>
                </div>
              </div>

              {/* Priority Change Section */}
              <div className="mb-6">
                <h3 className="text-md font-medium text-gray-900 mb-2">Change Priority</h3>
                <div className="flex gap-2">
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                  <button
                    onClick={handleChangePriority}
                    disabled={newPriority === ticket.priority}
                    className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Change Priority
                  </button>
                </div>
              </div>

              {/* Close Ticket Section */}
              <div className="flex justify-end">
                {ticket.status !== 'Closed' ? (
                  <button
                    onClick={handleCloseTicket}
                    className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                  >
                    ✅ Resolve Ticket
                  </button>
                ) : (
                  <span className="text-green-700 font-semibold">This ticket has been resolved.</span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default TicketDetailPage;
