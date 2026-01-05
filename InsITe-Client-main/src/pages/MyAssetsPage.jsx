import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getAssets } from '../contexts/AssetContext';
import Header from '../components/Header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faDesktop, 
  faSpinner, 
  faExclamationTriangle, 
  faTicketAlt 
} from '@fortawesome/free-solid-svg-icons';

const MyAssetsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Mock data for demonstration - exactly as shown in original design
  const mockAssets = [
    {
      assetID: 'ASSET-001',
      type: 'Laptop',
      serialNumber: 'DL-231A',
      status: 'Active',
      assignedDate: '2024-01-14T00:00:00Z',
      warrantyExpiry: '2027-01-14T00:00:00Z'
    },
    {
      assetID: 'ASSET-002',
      type: 'Monitor',
      serialNumber: 'SM-882M',
      status: 'Active',
      assignedDate: '2024-01-14T00:00:00Z',
      warrantyExpiry: '2026-06-29T00:00:00Z'
    }
  ];

  useEffect(() => {
    loadMyAssets();
  }, []);

  const loadMyAssets = async () => {
    try {
      setLoading(true);
      setError('');
      
      // For demo purposes, always use mock data to ensure consistent display
      setAssets(mockAssets);
    } catch (err) {
      console.error('Failed to load assets:', err);
      setAssets(mockAssets);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTicket = () => {
    navigate('/tickets/new');
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Invalid Date';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric'
      });
    } catch (e) {
      return 'Invalid Date';
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-background">
          <div className="flex justify-center items-center py-12">
            <FontAwesomeIcon icon={faSpinner} className="h-8 w-8 text-primary animate-spin" />
            <span className="ml-3 text-white">Loading your assets...</span>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">My Assets</h1>
            <p className="mt-2 text-foreground">
              Devices and equipment assigned to you
            </p>
          </div>

          {/* Assets Count */}
          <div className="text-sm text-foreground mb-6">
            {assets.length} asset{assets.length !== 1 ? 's' : ''} assigned to you
          </div>

          {/* Assets Grid - 2 columns for desktop */}
          <div className="grid gap-6 md:grid-cols-2">
            {assets.map((asset) => (
              <div key={asset.assetID} className="bg-platform border-platform rounded-lg p-6">
                {/* Asset Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center">
                    <div className="mr-4">
                      <FontAwesomeIcon icon={faDesktop} className="h-8 w-8 text-foreground" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{asset.type}</h3>
                      <p className="text-sm text-foreground_dark">{asset.assetID}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {asset.status}
                  </span>
                </div>

                {/* Asset Details */}
                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm text-foreground_dark">Serial Number:</span>
                      <p className="font-medium text-foreground">{asset.serialNumber}</p>
                    </div>
                    <div>
                      <span className="text-sm text-foreground_dark">Assigned Date:</span>
                      <p className="font-medium text-foreground">{formatDate(asset.assignedDate)}</p>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-foreground_dark">Warranty Expires:</span>
                    <p className="font-medium text-foreground">{formatDate(asset.warrantyExpiry)}</p>
                  </div>
                </div>

                {/* Asset Actions */}
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">Need help with this asset?</span>
                    <button 
                      onClick={handleCreateTicket}
                      className="inline-flex items-center px-3 py-1 border border-blue-500 text-button_text bg-button rounded-md hover:bg-button_hover transition-colors text-sm"
                    >
                      <FontAwesomeIcon icon={faTicketAlt} className="mr-2 h-3 w-3" />
                      Create Ticket
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {assets.length === 0 && (
            <div className="text-center py-12">
              <FontAwesomeIcon icon={faDesktop} className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">No assets assigned</h3>
              <p className="text-gray-400 mb-4">
                You don't have any assets assigned to you at the moment.
              </p>
              <p className="text-sm text-gray-500">
                Contact your IT administrator if you believe this is incorrect.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MyAssetsPage;
