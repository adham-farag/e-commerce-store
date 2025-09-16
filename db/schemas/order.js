const { required } = require("joi");
const mongoose = require("mongoose");

module.exports = new mongoose.Schema({
  products: { type: Array, required: true },
  customerid: { type: mongoose.Types.ObjectId, required: true },
  status: { type: String, required: true, default: "new" },
});
