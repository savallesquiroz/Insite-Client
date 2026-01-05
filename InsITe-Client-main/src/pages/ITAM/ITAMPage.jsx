import React, { useState, useEffect } from 'react';
import AssetTable from '../../components/ITAM/AssetTable';
import AssetForm from '../../components/ITAM/AssetForm';
import Header from '../../components/Header';
import { getAssets as fetchAssets, createAsset, updateAsset, deleteAsset } from "../../contexts/AssetContext";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';

const ITAMPage = () => {
  const [assets, setAssets] = useState([]);
  const [editingAsset, setEditingAsset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchAssets();
      setAssets(data);
    } catch (err) {
      console.error('Failed to load assets:', err);
      setError('Failed to load assets. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (assetData) => {
    try {
      await createAsset(assetData);
      loadAssets(); // Reload the assets list
    } catch (err) {
      console.error('Failed to create asset:', err);
      setError('Failed to create asset. Please try again.');
    }
  };

  // FIXED: Correct function signature for handleUpdate
  const handleUpdate = async (assetData) => {
    try {
      if (!assetData.assetID) {
        throw new Error('Asset ID is required for update');
      }
      // Extract assetID and pass it separately as required by updateAsset function
      const { assetID, ...updateData } = assetData;
      await updateAsset(assetID, updateData);
      setEditingAsset(null);
      loadAssets(); // Reload the assets list
    } catch (err) {
      console.error('Failed to update asset:', err);
      setError('Failed to update asset. Please try again.');
    }
  };

  const handleDelete = async (assetId) => {
    try {
      if (!window.confirm('Are you sure you want to delete this asset?')) {
        return;
      }
      await deleteAsset(assetId);
      loadAssets(); // Reload the assets list
    } catch (err) {
      console.error('Failed to delete asset:', err);
      setError('Failed to delete asset. Please try again.');
    }
  };

  const handleEdit = (asset) => {
    setEditingAsset(asset);
  };

  const handleCancelEdit = () => {
    setEditingAsset(null);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4">IT Asset Management</h1>
            <p className="text-foreground">
              Manage and track IT assets across the organization
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
              <div className="flex items-center">
                <FontAwesomeIcon icon={faExclamationTriangle} className="mr-2" />
                {error}
              </div>
            </div>
          )}

          <div className="mb-6">
            <AssetForm
              onCreate={handleCreate}
              onUpdate={handleUpdate}
              editingAsset={editingAsset}
              setEditingAsset={handleCancelEdit}
            />
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <FontAwesomeIcon icon={faSpinner} className="animate-spin h-8 w-8 text-primary mb-4" />
                <p className="text-foreground">Loading assets...</p>
              </div>
            </div>
          ) : (
            <div className="bg-platform rounded-lg shadow overflow-hidden">
              <AssetTable
                assets={assets}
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

export default ITAMPage;
