const User = require('../models/User');

const addUser = async (req, res) => {
  try {

    const { username, phone, email } = req.body;

    const user = await User.create({
      username,
      phone,
      email
    });

    res.status(201).json(user);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

const getUsers = async (req, res) => {
  try {

    const users = await User.findAll();

    res.status(200).json(users);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

const deleteUser = async (req, res) => {
  try {

    const id = req.params.id;

    await User.destroy({
      where: { id }
    });

    res.status(200).json({
      message: 'User deleted'
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

module.exports = {
  addUser,
  getUsers,
  deleteUser
};