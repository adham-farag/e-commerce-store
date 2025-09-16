const { custom } = require("joi");
const customersmodels = require("../models/customer");

const add = async (request, response, next) => {
  try {
    const address = { ...request.body };
    const customer = request.decodedToken;

    const queryresult = await customersmodels.addAddress(customer.id, address);
    console.log(customer.id);
    console.log(address);

    console.log(queryresult);

    if (queryresult === null) {
      return response.status(404).json({
        status: "error",
        msg: "customer not found",
      });
    }

    return response.status(201).json({
      status: "ok",
      msg: "address updated",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  add,
};
