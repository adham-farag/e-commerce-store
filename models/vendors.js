const configdb = require("../db/config");
const vendorSchema = require("../db/schemas/vendor");

const databaseName = "ecommerce";
const collectionName = "vendors";

const selectOne = async (condation) => {
  const vendorcollection = await configdb.openconnection(
    databaseName,
    collectionName,
    vendorSchema
  );

  const vendor = await vendorcollection.findOne(condation);
  return vendor;
};

const addOne = async (vendor) => {
  const vendorcollection = await configdb.openconnection(
    databaseName,
    collectionName,
    vendorSchema
  );

  const insertresult = await vendorcollection.insertMany(vendor);

  return vendor;
};

const selectAll = async (condation) => {
  const vendorcollection = await configdb.openconnection(
    databaseName,
    collectionName,
    vendorSchema
  );

  const vendors = await vendorcollection.find(condation);

  return vendors;
};

const updatevendor = async (vendor) => {
  const vendorcollection = await configdb.openconnection(
    databaseName,
    collectionName,
    vendorSchema
  );

  const queryresult = await vendorcollection.findByIdAndUpdate(vendor.id, {
    name: vendor.name,
    email: vendor.email,
  });

  return queryresult;
};

const deleteVendor = async (vendorid) => {
  const vendorcollection = await configdb.openconnection(
    databaseName,
    collectionName,
    vendorSchema
  );

  const vendor = await vendorcollection.findByIdAndUpdate(vendorid, {
    isDeleted: true,
  });

  return vendor;
};

const restore = async (vendorid) => {
  const vendorcollection = await configdb.openconnection(
    databaseName,
    collectionName,
    vendorSchema
  );

  const vendor = await vendorcollection.findByIdAndUpdate(vendorid, {
    isDeleted: false,
  });

  return vendor;
};


module.exports = {
  selectOne,
  addOne,
  selectAll,
  updatevendor,
  deleteVendor,
  restore,
  
};
