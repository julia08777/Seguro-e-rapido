const express = require('express');
const router = express.Router();
const clientsController = require('../controllers/clientsController');

router.post('/', clientsController.createClient);
router.get('/', clientsController.listClients);
router.get('/:id', clientsController.getClient);

module.exports = router;