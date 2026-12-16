const express = require('express');
const router = express.Router();
const notif = require('../controllers/notificationController');

router.get('/:recipient', notif.list);
router.post('/:recipient', notif.create);
router.patch('/:recipient/:nid', notif.markRead);

module.exports = router;