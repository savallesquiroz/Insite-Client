import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getTickets } from '../../contexts/TicketContext';
import TicketCard from './TicketCard';
import TicketFilters from './TicketFilters';
import TicketModal from './TicketModal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner, faExclamationTriangle, faTicketAlt, faPlus } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';

const TicketList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const data = await getTickets();

      let userTickets = data;
      if (user?.role === 'EndUser') {
        userTickets = data.filter(ticket => {
          return (
            ticket.createdBy?._id === user._id ||
            ticket.involvedUsers.some(u => u._id === user._id || u === user._id)
          );
        });
      }

      setTickets(userTickets);
      setFilteredTickets(userTickets);
    } catch (err) {
      setError('Failed to load tickets. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filteredData) => {
    setFilteredTickets(filteredData);
  };

  const handleTicketClick = (ticket) => {
    setSelectedTicket(ticket);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedTicket(null);
  };

  const handleTicketUpdate = () => {
    fetchTickets();
    setShowModal(false);
    setSelectedTicket(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <FontAwesomeIcon icon={faSpinner} className="animate-spin h-8 w-8 text-foreground mb-4" />
          <p className="text-foreground">Loading tickets...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4">
        <div className="flex items-center">
          <FontAwesomeIcon icon={faExclamationTriangle} className="h-5 w-5 text-red-400 mr-2" />
          <span className="text-red-700">{error}</span>
        </div>
        <button
          onClick={fetchTickets}
          className="mt-2 text-sm text-red-600 hover:text-red-500 underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {user?.role === 'EndUser' ? 'My Tickets' : 'All Tickets'}
          </h1>
          <p className="mt-1 text-sm text-foreground">
            {filteredTickets.length} of {tickets.length} tickets
          </p>
        </div>
        <button
          onClick={() => navigate('/tickets/new')}
          className="flex items-center px-4 py-2 bg-button text-button_text rounded-md hover:bg-button_hover focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <FontAwesomeIcon icon={faPlus} className="mr-2 h-4 w-4" />
          New Ticket
        </button>
      </div>

      <TicketFilters
        tickets={tickets}
        onFilterChange={handleFilterChange}
        userRole={user?.role}
      />

      {filteredTickets.length === 0 ? (
        <div className="text-center py-12">
          <FontAwesomeIcon icon={faTicketAlt} className="h-12 w-12 text-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No tickets found</h3>
          <p className="text-foreground_dark mb-4">
            {tickets.length === 0 
              ? "You haven't created any tickets yet." 
              : "Try adjusting your filters to see more results."}
          </p>
          <button
            onClick={() => navigate('/tickets/new')}
            className="inline-flex items-center px-4 py-2 bg-button text-button_text rounded-md hover:bg-button_hover"
          >
            <FontAwesomeIcon icon={faPlus} className="mr-2 h-4 w-4" />
            Create your first ticket
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredTickets.map((ticket) => (
            <TicketCard
              key={ticket._id}
              ticket={ticket}
              onClick={() => handleTicketClick(ticket)}
              userRole={user?.role}
            />
          ))}
        </div>
      )}

      {showModal && selectedTicket && (
        <TicketModal
          ticket={selectedTicket}
          onClose={handleCloseModal}
          onUpdate={handleTicketUpdate}
          userRole={user?.role}
          currentUser={user}
        />
      )}
    </div>
  );
};

export default TicketList;
