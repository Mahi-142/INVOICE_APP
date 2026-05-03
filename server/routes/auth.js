const router = require('express').Router();
const { register, login } = require('../controllers/authController');
const { authLimiter } = require('../middleware/rateLimiter');
const { body } = require('express-validator');

const validateRegister = [
  body('email').isEmail(),
  body('password').isLength({ min: 8 }),
  body('name').notEmpty()
];

router.post('/register', authLimiter, validateRegister, register);
router.post('/login', authLimiter, login);
module.exports = router;