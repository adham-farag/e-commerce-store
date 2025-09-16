const joi = require("joi");

NameValidator = (min, max) => {
  return joi
    .string()
    .min(min)
    .max(max)
    .pattern(/^[a-zA-Z0-9/  ]{2,20}$/)
    .required();
};
emailValidator = () => {
  return joi.string().email().min(8).max(30).required();
};
passwordValidateor = () => {
  return joi
    .string()
    .min(5)
    .max(20)
    .pattern(/^[a-zA-Z0-9 #$%]{5,20}$/)
    .required();
};

module.exports = {
  NameValidator,
  emailValidator,
  passwordValidateor,
};
