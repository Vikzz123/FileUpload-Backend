const express = require('express');
const router = express.Router();
const { localFileUpload, imageUpload, videoUpload, imageSizeReducer} = require('../Controllers/FileUpload.controller');

router.post('/localUpload', localFileUpload);
router.post('/imageUpload', imageUpload);
router.post('/videoUpload', videoUpload);
router.post('/imageSizeReducer', imageSizeReducer);

module.exports = router;