const express = require('express');
const router = express.Router();
const auth = require('./middleware.js');
const ctrl = require('./user.controller.js');

router.get('/profile', auth, ctrl.profile);

module.exports = router;
