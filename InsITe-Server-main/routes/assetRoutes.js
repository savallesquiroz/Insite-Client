const express = require('express');
const router = express.Router();

const authenticateToken = require('../middleware/authMiddleware');
const {
  getAssets,
  createAsset,
  getAssetById,
  updateAsset,
  deleteAsset
} = require('../controllers/assetController');

// GET /api/assets - fetch all assets
router.get('/', authenticateToken, getAssets);

// POST /api/assets - create a new asset
router.post('/', authenticateToken, createAsset);

// GET /api/assets/:id - fetch a single asset by ID
router.get('/:id', authenticateToken, getAssetById);

// PUT /api/assets/:id - update an existing asset
router.put('/:id', authenticateToken, updateAsset);

// Patch /api/assets/:id - Partially update an existing asset
router.patch('/:id', authenticateToken, updateAsset);


// DELETE /api/assets/:id - delete an asset
router.delete('/:id', authenticateToken, deleteAsset);

module.exports = router;
