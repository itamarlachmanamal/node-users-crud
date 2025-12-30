const User = require('../models/user.model');

exports.getUsers = (req, res) => {
    res.json(User.getAll());
};

exports.createUser = (req, res) => {
    const user = User.create(req.body);
    res.status(201).json(user);
};

exports.updateUser = (req, res) => {
    const id = parseInt(req.params.id);
    const user = User.update(id, req.body);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
};

exports.deleteUser = (req, res) => {
    const id = parseInt(req.params.id);
    const deleted = User.delete(id);

    if (!deleted) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
};
