const { request, response } = require("express");
const productmodels = require("../models/product");

const add = async (request, response, next) => {
  try {
    const decodedToken = request.decodedToken;

    if (!decodedToken.id) {
      return response.status(403).json({
        status: "error",
        msg: "vendor id required",
      });
    }

    const product = { ...request.body, vendorId: decodedToken.id };
    product.currentquantity = product.quantity;

    if (product.isClothes === "1") {
      delete product.quantity;
      product.sizes = JSON.parse(product.sizes);
      product.sizes.map((value) => {
        value.currentquantity = value.quantity;
      });
    } else {
      delete product.sizes;
      product.currentquantity = product.quantity;
    }

    console.log("sizes type:", typeof product.sizes, product.sizes);

    const insertresult = await productmodels.add(product);

    return response.status(201).json({
      status: "ok",
      msg: "product inserted",
    });
  } catch (error) {
    next(error);
  }
};

const select = async (request, response, next) => {
  try {
    const decodedToken = request.decodedToken;

    if (!decodedToken.id) {
      return response.status(403).json({
        status: "error",
        msg: "vendor id required",
      });
    }

    const vendorId = request.decodedToken.id;
    const products = await productmodels.select(vendorId);
    return response.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  add,
  select,
};
