const { request } = require("express");
const joi = require("joi");
const validator = require("../helpers/customerValidator");

module.exports = (request, response, next) => {
  const customer = { ...request.body };

  const validate = joi
    .object({
      firstName: validator.NameValidator(3, 20),
      lastName: validator.NameValidator(3, 20),
      email: validator.emailValidator(),
      password: validator.passwordValidateor(),
    })
    .validate(customer);
  if (validate.error) {
    return response.status(400).json({
      status: "error",
      msg: validate.error.details,
    });
  } else {
    next();
  }
};
