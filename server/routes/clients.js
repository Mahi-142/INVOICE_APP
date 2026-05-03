const router = require('express').Router();

router.get('/', (req, res) => res.json({ message: 'clients route works' }));

module.exports = router;