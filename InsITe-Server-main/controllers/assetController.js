// assetController.js

const Asset = require('../models/Asset');

// Get all assets
exports.getAssets = async (req, res) => {
  try {
    let assets;

    if (req.user.role === 'Admin' || req.user.role === 'Technician') {
      assets = await Asset.find().populate('assignedTo', 'email');
    } else {
      // Only show assets assigned to the current user
      assets = await Asset.find({ assignedTo: req.user.userId }).populate('assignedTo', 'email');
    }

    res.json(assets);
  } catch (err) {
    console.error('Error fetching assets:', err);
    res.status(500).json({ message: 'Server error while fetching assets' });
  }
};

// Create a new asset
exports.createAsset = async (req, res) => {
  try {
    const asset = new Asset(req.body);
    await asset.save();
    res.status(201).json(asset);
  } catch (err) {
    if (err.code === 11000 && err.keyPattern?.serialNumber) {
      return res.status(400).json({ message: 'Serial number already exists.' });
    }
    console.error('Failed to create asset:', err);
    res.status(400).json({ message: 'Failed to create asset' });
  }
};

// Get asset by ID
exports.getAssetById = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);
    if (!asset) return res.status(404).json({ message: 'Asset not found' });
    res.json(asset);
  } catch (err) {
    console.error('Failed to fetch asset:', err);
    res.status(500).json({ message: 'Failed to fetch asset' });
  }
};

// Update asset
exports.updateAsset = async (req, res) => {
  try {
    const asset = await Asset.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!asset) return res.status(404).json({ message: 'Asset not found' });
    res.json(asset);
  } catch (err) {
    if (err.code === 11000 && err.keyPattern?.serialNumber) {
      return res.status(400).json({ message: 'Serial number already exists.' });
    }
    console.error('Failed to update asset:', err);
    res.status(400).json({ message: 'Failed to update asset' });
  }
};

// Delete asset
exports.deleteAsset = async (req, res) => {
  try {
    const asset = await Asset.findByIdAndDelete(req.params.id);
    if (!asset) return res.status(404).json({ message: 'Asset not found' });
    res.json({ message: 'Asset deleted' });
  } catch (err) {
    console.error('Failed to delete asset:', err);
    res.status(500).json({ message: 'Failed to delete asset' });
  }
};
