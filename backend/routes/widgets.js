const express = require('express');
const router = express.Router();
const widgetController = require('../controllers/widgetController');


router.get('/', widgetController.getAllWidgets);

router.post('/', widgetController.createWidget);

router.delete('/:id', widgetController.deleteWidget);

router.get('/:id', widgetController.getWidgetById);

module.exports = router;
