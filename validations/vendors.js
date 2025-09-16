const { request, response } = require("express");
const joi = require("joi");

module.exports = (request, response, next) => {
  const vendor = { ...request.body };

  const isvalid = joi
    .object({
      name: joi
        .string()
        .min(2)
        .max(20)
        .pattern(/^[a-zA-Z ]{2,20}$/)
        .required(),
      email: joi.string().email().min(8).max(30).required(),
      password: joi
        .string()
        .min(8)
        .max(20)
        .pattern(/^[a-zA-Z0-9 #$%]{8,20}$/)
        .required(),
    })
    .validate(vendor);

  if (isvalid.error) {
    response.status(400).json({
      status: "error",
      msg: isvalid.error.details[0],
    });
  }
  next();
};
