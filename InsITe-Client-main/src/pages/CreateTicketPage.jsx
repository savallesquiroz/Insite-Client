import React from 'react';
import TicketForm from '../components/Tickets/TicketForm';
import Header from '../components/Header';

const CreateTicketPage = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-background">
        {/* Page Header Section */}
        <div className="bg-platform shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-6">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Create New Ticket</h1>
                <p className="mt-1 text-sm text-foreground">
                  Submit a new IT support request
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-2xl mx-auto">
            <TicketForm />
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateTicketPage;
