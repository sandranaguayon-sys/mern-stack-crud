const notesControl = {};

const Note = require('../models/Note');

notesControl.getNotes = async (req, res) => {
    const notes = await Note.find();
    res.json(notes);
};

notesControl.createNote = async (req, res) => {
    const { title, content, date, author } = req.body;

    const newNote = new Note({
        title: title,
        content: content,
        date: date,
        author: author
    });

    await newNote.save();
    res.json({message: 'Note saved'});
};

notesControl.getNote = async (req, res) => {
    const note = await Note.findById(req.params.id);
    res.json(note);
};

notesControl.editNote = async (req, res) => {
    const { title, content, author } = req.body;
    await Note.findOneAndUpdate({_id: req.params.id}, {
        title,
        author, 
        content
    });

    res.json({message: 'Note updated'});
};

notesControl.removeNote = async (req, res) => {
    await Note.findOneAndDelete({_id: req.params.id});
    res.json({message: 'Note deleted'});
};

module.exports = notesControl;