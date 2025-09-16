const { string } = require("joi");
const mongoose = require("mongoose");

module.exports = new mongoose.Schema({
  title: { type: String, required: true },
  vendorId: { type: mongoose.Schema.Types.ObjectId, required: true },
  details: { type: String, required: true },
  price: { type: Number, required: true },
  discount: { type: Number, required: true },
  quantity: { type: Number, required: false },
  currentquantity: { type: Number, required: false },
  isClothes: { type: Boolean, default: true, required: true },
  sizes: { type: Array, default: undefined },
  imageurl: { type: String, required: true },
  isAvilable: { type: Boolean, default: true, required: true },
  isDeleted: { type: Boolean, default: false, required: true },
  createdAt: { type: Date, default: Date.now, required: true },
});
