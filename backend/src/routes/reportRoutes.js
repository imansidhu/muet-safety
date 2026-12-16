const express = require('express');
const router = express.Router();
const reports = require('../controllers/reportController');

router.get('/', reports.list);
router.post('/', reports.create);
router.get('/:id', reports.one);
router.patch('/:id', reports.update);

module.exports = router;