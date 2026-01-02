const  { Router } = require('express');

const router = Router();

const { getUsers, createUser, getUser, editUser, removeUser } = require('../controllers/users.controller');

router.route('/').get(getUsers).post(createUser);

router.route('/:id').get(getUser).put(editUser).delete(removeUser);

module.exports = router;