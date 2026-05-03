const router = require('express').Router();

router.get('/', (req, res) => res.json({ message: 'invoices route works' }));

module.exports = router;