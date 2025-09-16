const { required, object } = require("joi");
const mongoose = require("mongoose");

module.exports = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  address: { type: Object, default: undefined },
  cart: { type: Array, required: true },
  pageId: { type: String, required: true, unique: true },
  isDeleted: { type: Boolean, default: false, required: true },
  createdAt: { type: Date, default: Date.now, required: true },
});
