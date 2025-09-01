const userModel = require('../models/userModel')

exports.createUser = async (req, res) => {
  const { name, email, password, age, isMarried, gender } = req.body

  try {
    const checkUser = await userModel.findOne({ email: email?.toLowerCase() })
    if (checkUser) {
      return res.status(404).json({
        message: 'user already exists',
      })
    }

    const newUser = await userModel.create({
      name,
      email: email?.toLowerCase(),
      password,
      age,
      isMarried,
      gender,
    })

    return res.status(201).json({
      message: 'User created successfully',
      data: newUser,
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Error creating user',
      error: error.message,
    })
  }
}
exports.getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find()

    return res.status(201).json({
      message: 'Users retrieved',
      total: users.length,
      data: users,
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Error getting users',
      error: error.message,
    })
  }
}
exports.getOneUser = async (req, res) => {
  const { id } = req.params
  try {
    const user = await userModel.findById(id)

    return res.status(201).json({
      message: 'User retrieved',
      data: user,
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Error finding user',
      error: error.message,
    })
  }
}
exports.updateUser = async (req, res) => {
  const { id } = req.params
  const { name, email, password, age, isMarried, gender } = req.body
  try {
    const findUser = await userModel.findById(id)
    if (!findUser) {
      return res.status(404).json({
        message: 'user not found',
      })
    }

    const data = {
      name,
      email: email?.toLowerCase(),
      password,
      age,
      isMarried,
      gender,
    }

    const updatedUser = await userModel.findByIdAndUpdate(id, data, { new: true })

    return res.status(200).json({
      message: 'User updated successfully',
      data: updatedUser,
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Error finding user user',
      error: error.message,
    })
  }
}

exports.deleteUser = async (req, res) => {
  const { id } = req.params

  try {
    const findUser = await userModel.findById(id)

    if (!findUser) {
      return res.status(200).json({
        message: 'user not found',
      })
    }
    const deletedUser = await userModel.findByIdAndDelete(id)
    return res.status(200).json({
      message: 'User deleted successfully',
      data: deletedUser,
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Error deleting user',
      error: error.message,
    })
  }
}
