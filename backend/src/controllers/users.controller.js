const usersControl = {};

const User = require('../models/User')

usersControl.getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
};

usersControl.createUser = async (req, res) => {
    const { username } = req.body;

    const newUser = new User({
        username
    });

    await newUser.save();
    res.json({message: 'User saved'});
};

usersControl.getUser = async (req, res) => {
    const user = await User.findById(req.params.id);
    res.json(user);
};


usersControl.editUser = async (req, res) => {
    const { username } = req.body;
    await User.findOneAndUpdate({_id: req.params.id}, {
        username
    });

    res.json({message: 'User updated'});
};

usersControl.removeUser = async (req, res) => {
    await User.findOneAndDelete({_id: req.params.id});
    res.json({message: 'User deleted'});
};

module.exports = usersControl;