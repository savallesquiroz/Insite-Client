import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getAssets, createAsset, updateAsset, deleteAsset } from '../contexts/AssetContext';
import AssetTable from '../components/ITAM/AssetTable';
import AssetForm from '../components/ITAM/AssetForm';
import Header from '../components/Header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSpinner, 
  faExclamationTriangle, 
  faDesktop,
  faPlus,
  faSearch
} from '@fortawesome/free-solid-svg-icons';

const AssetsPage = () => {
  const { user } = useAuth();
  const [assets, setAssets] = useState([]);
  const [filteredAssets, setFilteredAssets] = useState([]);
  const [editingAsset, setEditingAsset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadAssets();
  }, []);

  useEffect(() => {
    filterAssets();
  }, [assets, searchTerm, statusFilter]);

  const loadAssets = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Try to fetch from backend first
      try {
        const data = await getAssets();
        setAssets(data);
      } catch (apiError) {
        console.warn('API not available, using placeholder data:', apiError);
        
        // Fallback to placeholder data with backend-compatible structure
        const placeholderAssets = [
          {
            _id: '1',
            hostname: 'LAPTOP-001',
            serialNumber: 'DL-231A',
            assignedTo: { 
              _id: 'user-123',
              email: 'john.doe@company.com' 
            },
            location: 'HQ - Room 204',
            dateIssued: '2024-01-15T00:00:00.000Z',
            warrantyExpiration: '2027-01-15T00:00:00.000Z',
            createdAt: '2024-01-15T00:00:00.000Z'
          },
          {
            _id: '2',
            hostname: 'MONITOR-001',
            serialNumber: 'SM-882M',
            assignedTo: { 
              _id: 'user-456',
              email: 'jane.smith@company.com' 
            },
            location: 'HQ - Room 205',
            dateIssued: '2024-01-15T00:00:00.000Z',
            warrantyExpiration: '2026-06-30T00:00:00.000Z',
            createdAt: '2024-01-15T00:00:00.000Z'
          },
          {
            _id: '3',
            hostname: 'PRINTER-001',
            serialNumber: 'HP-573P',
            assignedTo: null,
            location: 'HQ - Print Room',
            dateIssued: null,
            warrantyExpiration: '2025-12-31T00:00:00.000Z',
            createdAt: '2024-01-15T00:00:00.000Z'
          }
        ];
        
        setAssets(placeholderAssets);
      }
    } catch (err) {
      console.error('Failed to load assets:', err);
      setError('Failed to load assets. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const filterAssets = () => {
    let filtered = [...assets];

    if (searchTerm) {
      filtered = filtered.filter(asset =>
        (asset.hostname || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (asset.assignedTo?.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (asset.location || '').toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter) {
      if (statusFilter === 'Active') {
        filtered = filtered.filter(asset => asset.assignedTo);
      } else if (statusFilter === 'Available') {
        filtered = filtered.filter(asset => !asset.assignedTo);
      }
    }

    setFilteredAssets(filtered);
  };

  const handleCreate = async (assetData) => {
    try {
      const newAsset = await createAsset(assetData);
      setAssets(prev => [...prev, newAsset]);
      setShowForm(false);
    } catch (err) {
      console.error('Failed to create asset:', err);
      
      // Fallback for demo purposes
      const newAsset = {
        ...assetData,
        _id: `temp-${Date.now()}`,
        createdAt: new Date().toISOString()
      };
      
      setAssets(prev => [...prev, newAsset]);
      setShowForm(false);
      setError('Asset created locally (API not available)');
    }
  };

  const handleUpdate = async (assetData) => {
    try {
      const updatedAsset = await updateAsset(assetData._id, assetData);
      setAssets(prev => prev.map(asset => 
        asset._id === assetData._id ? updatedAsset : asset
      ));
      setEditingAsset(null);
    } catch (err) {
      console.error('Failed to update asset:', err);
      
      // Fallback for demo purposes
      setAssets(prev => prev.map(asset => 
        asset._id === assetData._id ? { ...asset, ...assetData } : asset
      ));
      setEditingAsset(null);
      setError('Asset updated locally (API not available)');
    }
  };

  const handleDelete = async (assetId) => {
    if (!window.confirm('Are you sure you want to delete this asset?')) {
      return;
    }

    try {
      await deleteAsset(assetId);
      setAssets(prev => prev.filter(asset => asset._id !== assetId));
    } catch (err) {
      console.error('Failed to delete asset:', err);
      
      // Fallback for demo purposes
      setAssets(prev => prev.filter(asset => asset._id !== assetId));
      setError('Asset deleted locally (API not available)');
    }
  };

  const handleEdit = (asset) => {
    setEditingAsset(asset);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingAsset(null);
    setShowForm(false);
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-background">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <FontAwesomeIcon icon={faSpinner} className="animate-spin h-8 w-8 text-primary mb-4" />
              <p className="text-foreground">Loading assets...</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background">
        {/* Page Header */}
        <div className="bg-platform shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-6">
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {user?.role === 'EndUser' ? 'My Assets' : 'All Assets'}
                </h1>
                <p className="mt-1 text-sm text-foreground">
                  {user?.role === 'EndUser' 
                    ? 'Devices and equipment assigned to you'
                    : 'Manage IT assets across the organization'
                  }
                </p>
              </div>
              {(user?.role === 'Technician' || user?.role === 'Admin') && (
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-button_hover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  <FontAwesomeIcon icon={faPlus} className="mr-2 h-4 w-4" />
                  Add Asset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
              <div className="flex items-center">
                <FontAwesomeIcon icon={faExclamationTriangle} className="mr-2" />
                {error}
              </div>
            </div>
          )}

          {/* Search and Filter Bar */}
          <div className="bg-platform border border-gray-200 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search assets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">All Statuses</option>
                <option value="Active">Active (Assigned)</option>
                <option value="Available">Available (Unassigned)</option>
              </select>

              {/* Results Count */}
              <div className="flex items-center text-sm text-foreground">
                {filteredAssets.length} of {assets.length} assets
              </div>
            </div>
          </div>

          {/* Asset Form */}
          {showForm && (
            <div className="mb-6">
              <AssetForm
                onCreate={handleCreate}
                onUpdate={handleUpdate}
                editingAsset={editingAsset}
                setEditingAsset={handleCancelEdit}
              />
            </div>
          )}

          {/* Assets Display */}
          {filteredAssets.length === 0 ? (
            <div className="text-center py-12">
              <FontAwesomeIcon icon={faDesktop} className="h-12 w-12 text-muted mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                {searchTerm || statusFilter ? 'No matching assets found' : 'No assets available'}
              </h3>
              <p className="text-foreground">
                {searchTerm || statusFilter 
                  ? 'Try adjusting your search criteria or filters.'
                  : 'Assets will appear here once they are registered in the system.'
                }
              </p>
            </div>
          ) : (
            <div className="bg-platform rounded-lg shadow overflow-hidden">
              <AssetTable
                assets={filteredAssets}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AssetsPage;
