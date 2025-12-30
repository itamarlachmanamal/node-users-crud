const express = require('express');
const router = express.Router();

const usersController = require('../controllers/users.controller');
const validateUser = require('../middleware/validateUser');

router.get('/', usersController.getUsers);
router.post('/', validateUser, usersController.createUser);
router.put('/:id', validateUser, usersController.updateUser);
router.delete('/:id', usersController.deleteUser);

module.exports = router;
