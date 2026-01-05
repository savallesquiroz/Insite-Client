import React from 'react';

const AssetTable = ({ assets, onEdit, onDelete }) => {
  const getStatusFromAsset = (asset) => {
    // Determine status based on asset properties
    if (asset.assignedTo) {
      return 'Active';
    }
    return 'Available';
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">Hostname</th>
            <th className="border px-4 py-2 text-left">Serial Number</th>
            <th className="border px-4 py-2 text-left">Assigned To</th>
            <th className="border px-4 py-2 text-left">Location</th>
            <th className="border px-4 py-2 text-left">Date Issued</th>
            <th className="border px-4 py-2 text-left">Warranty Expiration</th>
            <th className="border px-4 py-2 text-left">Status</th>
            <th className="border px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {assets.length === 0 ? (
            <tr>
              <td colSpan="8" className="text-center p-4">No assets found.</td>
            </tr>
          ) : (
            assets.map((asset) => (
              <tr key={asset._id || asset.assetID} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{asset.hostname || '-'}</td>
                <td className="border px-4 py-2">{asset.serialNumber}</td>
                <td className="border px-4 py-2">
                  {asset.assignedTo?.email || asset.assignedTo?.name || 'Unassigned'}
                </td>
                <td className="border px-4 py-2">{asset.location || '-'}</td>
                <td className="border px-4 py-2">
                  {asset.dateIssued 
                    ? new Date(asset.dateIssued).toLocaleDateString() 
                    : '-'
                  }
                </td>
                <td className="border px-4 py-2">
                  {asset.warrantyExpiration 
                    ? new Date(asset.warrantyExpiration).toLocaleDateString() 
                    : '-'
                  }
                </td>
                <td className="border px-4 py-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    getStatusFromAsset(asset) === 'Active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {getStatusFromAsset(asset)}
                  </span>
                </td>
                <td className="border px-4 py-2 space-x-2">
                  <button
                    onClick={() => onEdit(asset)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(asset._id || asset.assetID)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AssetTable;
