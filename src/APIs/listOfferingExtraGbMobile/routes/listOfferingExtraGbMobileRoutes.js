const express = require('express');
const router = express.Router();

const { listOfferingExtraGbMobileHandler } = require('../controllers/listOfferingExtraGbMobileController');
const { authenticate } = require('../../../middleware/authMiddleware');

router.get('/', authenticate, listOfferingExtraGbMobileHandler);

module.exports = router;