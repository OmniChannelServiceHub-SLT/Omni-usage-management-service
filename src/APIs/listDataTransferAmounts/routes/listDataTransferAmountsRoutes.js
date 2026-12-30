const express = require('express');
const router = express.Router();

const { listDataTransferAmountsHandler } = require('../controllers/listDataTransferAmountsController');
const { authenticate } = require('../../../middleware/authMiddleware');

router.get('/', authenticate, listDataTransferAmountsHandler);

module.exports = router;