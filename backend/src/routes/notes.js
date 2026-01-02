const  { Router } = require('express');

const router = Router();

const { getNotes, createNote, getNote, editNote, removeNote } = require('../controllers/notes.controller');

router.route('/').get(getNotes).post(createNote);

router.route('/:id').get(getNote).put(editNote).delete(removeNote);

module.exports = router;