import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '../Header';
import QuickActions from './QuickActions';
import StatusSummary from './StatusSummary';
import RecentActivity from './RecentActivity';
import { useAuth } from '../../contexts/AuthContext';
import { getAssets } from '../../contexts/AssetContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDesktop, faSpinner } from '@fortawesome/free-solid-svg-icons';

const UnifiedDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [userAssets, setUserAssets] = useState([]);
  const [loadingAssets, setLoadingAssets] = useState(false);

  useEffect(() => {
    if (user?.role === 'EndUser') {
      loadUserAssets();
    }
  }, [user]);

  const loadUserAssets = async () => {
    try {
      setLoadingAssets(true);
      
      // For demonstration purposes, using placeholder data
      // In a real implementation, this would filter assets by user ID from the backend
      const placeholderAssets = [
        {
          assetID: 'ASSET-001',
          type: 'Dell Laptop',
          serialNumber: '231A',
          status: 'Active'
        },
        {
          assetID: 'ASSET-002',
          type: 'Samsung Monitor', 
          serialNumber: '882M',
          status: 'Active'
        }
      ];
      
      setUserAssets(placeholderAssets);
    } catch (error) {
      console.error('Failed to load user assets:', error);
      setUserAssets([]);
    } finally {
      setLoadingAssets(false);
    }
  };

  const handleViewAllAssets = () => {
    if (user?.role === 'EndUser') {
      navigate('/assets/my-assets');
    } else {
      navigate('/assets');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'Retired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Welcome back, {user?.email?.split('@')[0] || 'User'}
          </h1>
          <p className="mt-2 text-sm text-foreground">
            Here's what's happening with your IT requests and assets today.
          </p>
        </div>
        
        {/* Quick Actions */}
        <div className="mb-8">
          <QuickActions />
        </div>
        
        {/* Status Summary Cards */}
        <div className="mb-8">
          <StatusSummary />
        </div>
        
        {/* Recent Activity and My Assets Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <RecentActivity />
          
          {/* My Assets Section - Only for End Users */}
          {user?.role === 'EndUser' && (
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">My Assets</h3>
                {loadingAssets && (
                  <FontAwesomeIcon icon={faSpinner} className="animate-spin h-4 w-4 text-gray-400" />
                )}
              </div>
              
              {loadingAssets ? (
                <div className="space-y-3">
                  <div className="animate-pulse flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                  </div>
                  <div className="animate-pulse flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
              ) : userAssets.length > 0 ? (
                <div className="space-y-3">
                  {userAssets.slice(0, 3).map((asset) => (
                    <div key={asset.assetID} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center space-x-3">
                        <FontAwesomeIcon icon={faDesktop} className="h-4 w-4 text-primary" />
                        <div>
                          <p className="font-medium text-gray-900">{asset.type}</p>
                          <p className="text-sm text-gray-500">Asset ID: {asset.serialNumber}</p>
                        </div>
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(asset.status)}`}>
                        {asset.status}
                      </span>
                    </div>
                  ))}
                  
                  {userAssets.length > 3 && (
                    <p className="text-sm text-gray-500 text-center py-2">
                      and {userAssets.length - 3} more asset{userAssets.length - 3 !== 1 ? 's' : ''}
                    </p>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FontAwesomeIcon icon={faDesktop} className="h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-gray-500 text-sm">No assets assigned</p>
                  <p className="text-gray-400 text-xs mt-1">Contact IT if you need equipment</p>
                </div>
              )}
              
              <button 
                onClick={handleViewAllAssets}
                className="mt-4 w-full text-center text-sm text-blue-600 hover:text-blue-500 transition-colors py-2 border border-transparent hover:border-blue-200 rounded-md"
              >
                {userAssets.length > 0 ? 'View all assets' : 'View asset details'}
              </button>
              
              {/* Note about placeholder data */}
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                <p className="text-xs text-blue-700">
                  <strong>Demo Note:</strong> Currently showing placeholder data. 
                  Full backend integration will be implemented in future iterations.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default UnifiedDashboard;
