const express = require('express');
const router = express.Router();
const dnsController = require('../controllers/dnsController');
const { protect, adminOnly } = require('../middleware/auth');

// Public routes
router.get('/lookup/:domain', dnsController.lookupDomain);

// Protected routes
router.use(protect);

router.get('/', dnsController.getAllRecords);
router.get('/zones', dnsController.getZones);
router.get('/:id', dnsController.getRecord);

// Admin only routes
router.post('/', adminOnly, dnsController.createRecord);
router.put('/:id', adminOnly, dnsController.updateRecord);
router.patch('/:id/toggle', adminOnly, dnsController.toggleRecord);
router.delete('/:id', adminOnly, dnsController.deleteRecord);

module.exports = router;
