const { response, request } = require("express");
const Joi = require("joi");
const vendor = require("../db/schemas/vendor");

module.exports = (request, response, next) => {
  const product = { ...request.body };
  if (product.sizes && typeof product.sizes === "string") {
    try {
      product.sizes = JSON.parse(product.sizes);
    } catch (error) {
      return response.status(400).json({
        status: "error",
        msg: "Invalid sizes format",
      });
    }
  }

  const valid = Joi.object({
    title: Joi.string()
      .min(2)
      .max(50)
      .pattern(/^[a-zA-Z/ ]{2,50}$/)
      .required(),
    vendorId: Joi.string()
      .min(24)
      .max(24)
      .pattern(/^[a-zA-Z0-9/ ]{24}$/),

    details: Joi.string()
      .min(3)
      .max(100)
      .pattern(/^[a-zA-Z0-9/ ]{3,100}$/)
      .required(),

    price: Joi.number().required(),
    quantity: Joi.number(),
    discount: Joi.number().required(),
    isClothes: Joi.number().required(),
    sizes: Joi.array().items(
      Joi.object({
        quantity: Joi.string(),
        size: Joi.string(),
      })
    ),
    imageurl: Joi.string().min(5),
  }).validate(product);

  if (valid.error) {
    return response.status(400).json({
      status: "error",
      msg: valid.error.details,
    });
  }
  next();
};
