const { request, response } = require("express");
const customermodels = require("../models/customer");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pageId = require("../helpers/get-file-name");
const customer = require("../validations/customer");
const { config } = require("dotenv");

const add = async (request, response, next) => {
  try {
    const customer = { ...request.body, pageId: pageId() };

    const queryresult = await customermodels.selectOne({
      email: customer.email,
    });

    if (queryresult === null) {
      const salt = bcrypt.genSaltSync(10);
      const hashedpassword = bcrypt.hashSync(customer.password, salt);
      customer.password = hashedpassword;

      const insertresult = await customermodels.add(customer);
      return response.status(201).json({
        status: "ok",
        msg: "customer inserted",
      });
    } else {
      return response.status(409).json({
        status: "ok",
        msg: "customer is duplicated",
      });
    }
  } catch (error) {
    next(error);
  }
};

const login = async (request, response, next) => {
  try {
    const customer = { ...request.body };

    const queryresult = await customermodels.selectOne({
      email: customer.email,
    });

    if (queryresult === null) {
      return response.status(404).json({
        status: "error",
        msg: `email: ${customer.email} not found`,
      });
    }

    const isMath = bcrypt.compareSync(customer.password, queryresult.password);

    if (isMath) {
      const token = jwt.sign(
        {
          email: queryresult.email,
          password: queryresult.password,
          id: queryresult._id,
        },
        process.env.KEY_TOKEN
      );

      response.header("x-auth-token", token);

      return response.status(200).json({
        status: "ok",
        msg: "login successfull",
        pageId: queryresult.pageId,
      });
    } else {
      return response.status(401).json({
        status: "error",
        msg: "invalid password ",
      });
    }
  } catch (error) {
    next(error);
  }
};

const profile = async (request, response, next) => {
  try {
    const pageId = request.params.pageId;

    const customer = await customermodels.getdataProfile(pageId);

    if (customer) {
      return response.status(200).json(customer);
    } else {
      return response.status(404).json({
        status: "ok",
        msg: "pageId not found",
      });
    }
  } catch (error) {
    next(error);
  }
};

const addtoshoppingcart = async (request, response, next) => {
  try {
    const { productId, numberofitems } = request.body;
    const customerid = request.decodedToken.id;

    const customer = await customermodels.addtocart(
      productId,
      customerid,
      numberofitems
    );
    return response.status(201).json({
      status: "ok",
      msg: "product added to shopping cart",
    });
  } catch (error) {
    next(error);
  }
};
const removefromcart = async (request, response, next) => {
  try {
    const { pId } = request.params;
    const customerid = request.decodedToken.id;
    const remove = await customermodels.removefromcart(customerid, pId);
    if (remove.modifiedCount === 1) {
      return response.status(200).json({
        status: "ok",
        msg: "product removed from cart",
      });
    }
    return response.status(404).json({
      status: "error",
      msg: "product not found",
    });
  } catch (error) {
    next(error);
  }
};
const updateshoppingCart = async (request, response, next) => {
  try {
    const { productId } = request.params;
    const customerid = request.decodedToken.id;
    const { numberofitems } = request.body;
    const customer = await customermodels.updateShoppingcart(
      customerid,
      productId,
      numberofitems
    );
    if (customer.modifiedCount === 1) {
      return response.status(200).json({
        status: "ok",
        msg: "number of items updated successfuly",
      });
    }

    return response.status(404).json({
      status: "error",
      msg: "product not found",
    });
  } catch (error) {
    next(error);
  }
};

const selectshoppingcart = async (request, response, next) => {
  try {
    const customerid = request.decodedToken.id;
    const cart = await customermodels.selectcart(customerid);
    return response.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  add,
  login,
  profile,
  addtoshoppingcart,
  removefromcart,
  updateshoppingCart,
  selectshoppingcart,
};
