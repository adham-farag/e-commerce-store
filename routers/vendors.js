const express = require("express");
const router = express.Router();
const vendorController = require("../controllers/vendors");
const vendorvalidation = require("../validations/vendors");
const loginvalidation = require("../validations/VendorLogin");

router.get("", vendorController.select);
router.post("/login", loginvalidation, vendorController.login);
router.post("", vendorvalidation, vendorController.add);
router.put("/:id", vendorvalidation, vendorController.update);
router.delete("/:id", vendorController.deleteVendor);
router.patch("/:id", vendorController.restore);

module.exports = router;
