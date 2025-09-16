const config = require("../db/config");
const orderschema = require("../db/schemas/order");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const databaseName = "ecommerce";
const collectionName = "orders";

const insert = async (order) => {
  const collectoin = await config.openconnection(
    databaseName,
    collectionName,
    orderschema
  );
  const result = await collectoin.insertMany(order);
  return result;
};
const selectOne = async (condition, fields) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    orderschema
  );

  const order = await collection.findOne(condition, fields);
  return order;
};

const updateOrder = async (orderId, orderStatus) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    orderschema
  );

  const queryresult = await collection.findByIdAndUpdate(orderId, {
    $set: {
      status: orderStatus,
    },
  });
  return queryresult;
};

const select = async (vendorId) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    orderschema
  );
  const Order = await collection.aggregate([
    {
      $lookup: {
        from: "products",
        localField: "products.productId",
        foreignField: "_id",
        as: "orderProduct",
      },
    },
    {
      $match: {
        "orderProduct.vendorId": new ObjectId(vendorId),
      },
    },
  ]);

  return Order;
};

module.exports = {
  insert,
  selectOne,
  updateOrder,
  select,
};
