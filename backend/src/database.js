const mongoose = require('mongoose');

const URI = process.env.MONGODB_URI != undefined ? process.env.MONGODB_URI : 'mongodb://localhost/databasetest';

mongoose.connect(URI);

const connection = mongoose.connection;

connection.once('open', () => {
    console.log('MongoDB is connected!');
});