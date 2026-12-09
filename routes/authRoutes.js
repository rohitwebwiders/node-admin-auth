const express = require('express');
const router = express.Router();

const AuthController = require('../controllers/AuthController');
const { loginValidation, updateProfileValidation, forgotPasswordValidation, resetPasswordValidation } = require('../validations/AuthValidation');
const authMiddleware = require('../middlewares/AuthMiddleware');

router.post(
    '/login',
    loginValidation,
    AuthController.login
);
router.put('/profile/update',
    authMiddleware,
    updateProfileValidation,
    AuthController.updateProfile
);
router.post('/forgot-password',
    forgotPasswordValidation,
    AuthController.forgotPassword
)
router.post('/reset-password',
    resetPasswordValidation,
    AuthController.resetPassword
);

module.exports = router;