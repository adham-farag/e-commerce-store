const { response } = require("express");
const joi = require("joi");

module.exports = (request, response, next) => {
  const address = { ...request.body };

  const validate = joi
    .object({
      apartmentNumber: joi.number().min(1).max(50).required(),
      address: joi
        .string()
        .min(5)
        .max(50)
        .pattern(/^[a-zA-Z0-9/' ]{2,50}$/)
        .required(),
      city: joi
        .string()
        .min(2)
        .max(50)
        .pattern(/^[a-zA-Z0-9/ ]{2,50}$/)
        .required(),
    })
    .validate(address);

  if (validate.error) {
    return response.status(400).json({
      status: "error",
      msg: validate.error.details,
    });
  }
  next();
};
