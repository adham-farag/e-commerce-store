const config = require("../db/config");
const productschema = require("../db/schemas/product");
const databaseName = "ecommerce";
const collectionName = "product";

const add = async (product) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    productschema
  );

  const queryresult = await collection.insertMany(product);

  return queryresult;
};

const select = async (vendorId) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    productschema
  );
  const products = await collection.find({
    vendorId: vendorId,
  });

  return products;
};
const selectOne = async (condition, fields) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    productschema
  );

  const product = await collection.findOne(condition, fields);
  return product;
};

const updatecurrentquantity = async (product) => {
  const collection = await config.openconnection(
    databaseName,
    collectionName,
    productschema
  );

  const queryresult = await collection.findByIdAndUpdate(product._id, {
    $set: {
      currentquantity: product.currentquantity,
    },
  });
  return queryresult;
};

module.exports = {
  add,
  select,
  selectOne,
  updatecurrentquantity,
};
