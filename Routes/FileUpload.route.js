const express = require('express');
const router = express.Router();
const { localFileUpload } = require('../Controllers/FileUpload.controller');

router.post('/localUpload', localFileUpload);

module.exports = router;