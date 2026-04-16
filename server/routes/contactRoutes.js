const express = require('express');
const router = express.Router();
const { sendContactQuery } = require('../controllers/contactController');

router.post('/', sendContactQuery);

module.exports = router;
