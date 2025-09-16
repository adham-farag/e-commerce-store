const { request, response } = require("express");
const joi = require("joi");

module.exports = (request, response, next) => {
  const user = { ...request.body };

  const validation = joi
    .object({
      email: joi.string().email().min(7).max(40).required(),
      password: joi.string().min(8).max(20).required(),
    })
    .validate(user);

  if (validation.error) {
    return response.status(400).json({
      status: "error",
      msg: validation.error.details,
    });
  }
  next();
};
