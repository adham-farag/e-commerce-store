const { updateshoppingCart } = require("../controllers/customer");
const config = require("../db/config");
const customerschema = require("../db/schemas/customer");
const customer = require("../validations/customer");
const mongoose = require("mongoose");
const OpjectId = mongoose.Types.ObjectId;

const databaseName = "ecommerce";
const collectionName = "customers";

const add = async (customer) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    customerschema
  );

  const insertresult = await collection.insertMany(customer);
  return customer;
};

const selectOne = async (condition, fields) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    customerschema
  );

  const customer = await collection.findOne(condition, fields);
  return customer;
};

const addAddress = async (customerid, address) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    customerschema
  );

  const queryresult = await collection.findByIdAndUpdate(customerid, {
    $set: {
      address: address,
    },
  });

  return queryresult;
};

const getdataProfile = async (pageId) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    customerschema
  );

  const profile = await collection.aggregate([
    {
      $addFields: {
        apartmentNumber: "$address.apartmentNumber",
        address: "$address.address",
        city: "$address.city",
      },
    },
    {
      $match: {
        pageId: pageId,
      },
    },
    {
      $project: {
        firstName: 1,
        lastName: 1,
        email: 1,
        pageId: 1,
        apartmentNumber: 1,
        address: 1,
        city: 1,
      },
    },
    {
      $limit: 1,
    },
  ]);
  return profile[0];
};

const update = async (customer) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    customerschema
  );

  const queryresult = await collection.findByIdAndUpdate(customer.id, {
    $set: {
      customer: customer,
    },
  });
  return queryresult;
};

const addtocart = async (productId, customerid, numberofitems) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    customerschema
  );

  pId = new OpjectId(productId);

  await collection.updateOne(
    {
      _id: customerid,
    },
    {
      $push: {
        cart: { productId: pId, numberofitems },
      },
    }
  );
};

const removefromcart = async (customerid, pId) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    customerschema
  );
  const queryresult = collection.updateOne(
    {
      _id: customerid,
    },
    {
      $pull: {
        cart: { productId: pId },
      },
    }
  );
  return queryresult;
};

const updateShoppingcart = async (customerid, productId, numberofitems) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    customerschema
  );

  const customer = await collection.updateOne(
    { _id: customerid, "cart.productId": productId },
    { $set: { "cart.$.numberofitems": numberofitems } }
  );
  return customer;
};

const selectcart = async (customerid) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    customerschema
  );
  const cart = await collection.aggregate([
    {
      $match: { _id: new OpjectId(customerid) },
    },
    {
      $unwind: { path: "$cart" },
    },
    {
      $addFields: {
        productId: "$cart.productId",
        numberofitems: "$cart.numberofitems",
      },
    },
    {
      $lookup: {
        from: "products",
        localField: "productId",
        foreignField: "_id",
        as: "product",
      },
    },
    {
      $unwind: { path: "$product" },
    },
    {
      $addFields: {
        title: "$product.title",
        price: "$product.price",
        imageurl: "$product.imageurl",
      },
    },
    {
      $project: {
        title: 1,
        price: 1,
        imageurl: 1,
      },
    },
  ]);

  return cart;
};

const resetcart = async (customerid) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    customerschema
  );

  const queryresult = await collection.findByIdAndUpdate(customerid, {
    $set: {
      cart: [],
    },
  });

  return queryresult;
};

module.exports = {
  add,
  selectOne,
  addAddress,
  getdataProfile,
  update,
  addtocart,
  removefromcart,
  updateShoppingcart,
  selectcart,
  resetcart,
};
