import React from 'react';
import TicketList from '../components/Tickets/TicketList';
import Header from '../components/Header';

const TicketsPage = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-banner shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-6">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Tickets</h1>
                <p className="mt-1 text-sm text-foreground">
                  Manage and track IT support requests
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <TicketList />
        </div>
      </div>
    </>
    
  );
};

export default TicketsPage;
