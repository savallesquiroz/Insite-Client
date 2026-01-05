import React, { useState, useEffect } from 'react';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const AssetForm = ({ onCreate, onUpdate, editingAsset, setEditingAsset }) => {
  const [hostname, setHostname] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [assignedEmail, setAssignedEmail] = useState('');
  const [assignedId, setAssignedId] = useState(null);
  const [assignedValid, setAssignedValid] = useState(false);
  const [checkingEmail, setCheckingEmail] = useState(false);
  const [location, setLocation] = useState('');
  const [dateIssued, setDateIssued] = useState('');
  const [warrantyExpiration, setWarrantyExpiration] = useState('');

  useEffect(() => {
    if (editingAsset) {
      setHostname(editingAsset.hostname || '');
      setSerialNumber(editingAsset.serialNumber || '');
      setAssignedEmail(editingAsset.assignedTo?.email || '');
      setAssignedId(editingAsset.assignedTo?._id || null);
      setAssignedValid(Boolean(editingAsset.assignedTo?._id));
      setLocation(editingAsset.location || '');
      setDateIssued(editingAsset.dateIssued?.slice(0, 10) || '');
      setWarrantyExpiration(editingAsset.warrantyExpiration?.slice(0, 10) || '');
    } else {
      clearForm();
    }
  }, [editingAsset]);

  const clearForm = () => {
    setHostname('');
    setSerialNumber('');
    setAssignedEmail('');
    setAssignedId(null);
    setAssignedValid(false);
    setCheckingEmail(false);
    setLocation('');
    setDateIssued('');
    setWarrantyExpiration('');
  };

  const checkEmail = async (email) => {
    setCheckingEmail(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${BASE_URL}/admin/users/email/${encodeURIComponent(email)}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!res.ok) throw new Error('User not found');
      const user = await res.json();
      setAssignedId(user._id);
      setAssignedValid(true);
    } catch (err) {
      setAssignedId(null);
      setAssignedValid(false);
    } finally {
      setCheckingEmail(false);
    }
  };

  const handleEmailBlur = () => {
    if (assignedEmail.trim()) {
      checkEmail(assignedEmail.trim());
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!serialNumber || !assignedValid || !location || !dateIssued || !warrantyExpiration) {
      alert('Please complete all required fields and ensure email is valid.');
      return;
    }

    const assetData = {
      hostname,
      serialNumber,
      assignedTo: assignedId,
      location,
      dateIssued: new Date(dateIssued).toISOString(),
      warrantyExpiration: new Date(warrantyExpiration).toISOString(),
    };

    if (editingAsset) {
      onUpdate({ ...assetData, _id: editingAsset._id });
    } else {
      onCreate(assetData);
    }

    clearForm();
    setEditingAsset(null);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 border p-4 rounded bg-white shadow">
      <h2 className="text-xl font-semibold mb-4">{editingAsset ? 'Edit Asset' : 'Add New Asset'}</h2>

      <div className="mb-3">
        <label className="block mb-1 text-foreground">Hostname</label>
        <input
          type="text"
          value={hostname}
          onChange={(e) => setHostname(e.target.value)}
          className="border p-2 w-full rounded"
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 text-foreground">Serial Number *</label>
        <input
          type="text"
          value={serialNumber}
          onChange={(e) => setSerialNumber(e.target.value)}
          required
          className="border p-2 w-full rounded"
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 text-foreground">Assigned To (User Email) *</label>
        <div className="relative">
          <input
            type="email"
            value={assignedEmail}
            onChange={(e) => {
              setAssignedEmail(e.target.value);
              setAssignedValid(false);
            }}
            onBlur={handleEmailBlur}
            required
            className={`border p-2 w-full rounded ${
              assignedEmail && !assignedValid ? 'border-red-500' : assignedValid ? 'border-green-500' : ''
            }`}
          />
          {checkingEmail && (
            <div className="absolute right-3 top-2">
              <svg className="animate-spin h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
            </div>
          )}
          {!checkingEmail && assignedValid && (
            <span className="absolute right-3 top-2 text-green-600 font-bold">✔</span>
          )}
        </div>
      </div>

      <div className="mb-3">
        <label className="block mb-1 text-foreground">Location *</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
          className="border p-2 w-full rounded"
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 text-foreground">Date Issued *</label>
        <input
          type="date"
          value={dateIssued}
          onChange={(e) => setDateIssued(e.target.value)}
          required
          className="border p-2 w-full rounded"
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 text-foreground">Warranty Expiration *</label>
        <input
          type="date"
          value={warrantyExpiration}
          onChange={(e) => setWarrantyExpiration(e.target.value)}
          required
          className="border p-2 w-full rounded"
        />
      </div>

      <div className="flex space-x-2">
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          {editingAsset ? 'Update Asset' : 'Add Asset'}
        </button>
        {editingAsset && (
          <button
            type="button"
            onClick={() => {
              clearForm();
              setEditingAsset(null);
            }}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default AssetForm;
