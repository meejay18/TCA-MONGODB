const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: ['Email is required', true],
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      required: true,
      enum: ['Female', 'Male'],
    },
    age: {
      type: Number,
    },
    isMarried: {
      type: Boolean,
    },
  },
  { timestamps: true }
)

const userModel = mongoose.model('users', userSchema)
module.exports = userModel
