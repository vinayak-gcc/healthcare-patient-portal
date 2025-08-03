const express = require('express');
const router = express.Router();
const DocumentController = require('../controllers/documentController');
const upload = require('../middleware/fileUpload');
const validation = require('../middleware/validation');

router.post('/upload', upload.single('file'), validation.validateFileUpload, DocumentController.uploadDocument);
router.get('/', DocumentController.getDocuments);
router.get('/:id', DocumentController.downloadDocument);
router.delete('/:id', DocumentController.deleteDocument);

module.exports = router;
