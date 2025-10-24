const express = require('express');
const router = express.Router();
const ctrl = require('./auth.controller.js');

router.post('/signup', ctrl.signup);
router.post('/login', ctrl.login);
router.post('/forgot-password', ctrl.forgotPassword);
router.post('/reset-password', ctrl.resetPassword);

module.exports = router;
