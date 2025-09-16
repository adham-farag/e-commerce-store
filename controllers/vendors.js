const { request } = require("express");
const vendormodels = require("../models/vendors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const add = async (request, response, next) => {
  try {
    //get data from body
    const vendor = { ...request.body };

    //duplcation

    const queryresult = await vendormodels.selectOne({
      email: vendor.email,
    });

    if (queryresult === null) {
      const salt = bcrypt.genSaltSync(10);
      const hashedpassword = bcrypt.hashSync(vendor.password, salt);
      vendor.password = hashedpassword;

      const insertresult = await vendormodels.addOne(vendor);

      return response.status(201).json({
        status: "ok",
        msg: "vendor is added",
      });
    } else {
      return response.status(409).json({
        status: "error",
        msg: "vendor is duplicated",
      });
    }
  } catch (error) {
    next(error);
  }
};
const select = async (request, response, next) => {
  try {
    const vendors = await vendormodels.selectAll({
      isDeleted: false,
    });

    response.status(200).json(vendors);
  } catch (error) {
    next(error);
  }
};

const update = async (request, response, next) => {
  try {
    const id = request.params.id;
    const vendor = { id, ...request.body };

    const isDuplicated = await vendormodels.selectOne({
      email: vendor.email,
      _id: { $ne: vendor.id },
    });

    if (isDuplicated !== null) {
      return response.status(409).json({
        status: "error",
        msg: `email:${vendor.email} is duplicated`,
      });
    }

    const queryresult = await vendormodels.updatevendor(vendor);

    if (queryresult === null) {
      return response.status(404).json({
        status: "error",
        msg: `vendor id :${vendor.id} not found`,
      });
    }

    return response.status(201).json({
      status: "ok",
      msg: "vendor updated",
    });
  } catch (error) {
    next(error);
  }
};

const deleteVendor = async (request, response, next) => {
  try {
    const vendorid = request.params.id;

    const queryresult = await vendormodels.deleteVendor(vendorid);

    if (queryresult === null) {
      return response.status(404).json({
        status: "ok",
        msg: "vendorid not found",
      });
    }

    return response.status(200).json({
      status: "ok",
      msg: "vendor deleted",
    });
  } catch (error) {
    next(error);
  }
};
const restore = async (request, response, next) => {
  try {
    const vendorid = request.params.id;

    const restorevendor = await vendormodels.restore(vendorid);

    if (restorevendor === null) {
      return response.status(404).json({
        status: "ok",
        msg: "vendorid not found",
      });
    }

    return response.status(200).json({
      status: "ok",
      msg: "vendor restored",
    });
  } catch (error) {
    next(error);
  }
};

const login = async (request, response, next) => {
  const vendor = { ...request.body };

  const queryresult = await vendormodels.selectOne({
    email: vendor.email,
  });

  if (queryresult === null) {
    return response.status(404).json({
      status: "error",
      msg: "email not found",
    });
  }

  const isMatch = bcrypt.compareSync(vendor.password, queryresult.password);

  if (isMatch) {
    const token = jwt.sign(
      {
        email: queryresult.email,
        name: queryresult.name,
        id: queryresult._id,
      },
      process.env.KEY_TOKEN
    );

    response.header("x-auth-token", token);
    response.status(200).json({
      status: "ok",
      msg: "login sucsseful",
    });
  } else {
    return response.status(401).json({
      status: "error",
      msg: "password is wrong",
    });
  }
};

module.exports = {
  add,
  select,
  update,
  deleteVendor,
  restore,
  login,
};
