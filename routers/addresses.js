const express = require("express");
const router = express.Router();

const addressescontroller = require("../controllers/addresses");
const addressvalidation = require("../validations/addresses");
const authMW = require("../middlewares/auth");

router.post("", authMW, addressvalidation, addressescontroller.add);

module.exports = router;
