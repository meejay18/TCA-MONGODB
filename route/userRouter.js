const express = require('express')
const {
  createUser,
  getAllUsers,
  getOneUser,
  updateUser,
  deleteUser,
} = require('../controller.js/userController')
const router = express.Router()

router.post('/user', createUser)
router.get('/users', getAllUsers)
router.get('/user/:id', getOneUser)
router.patch('/user/:id', updateUser)
router.delete('/user/:id', deleteUser)

module.exports = router
