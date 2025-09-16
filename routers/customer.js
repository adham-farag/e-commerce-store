const express = require("express");
const router = express.Router();
const customerscontroller = require("../controllers/customer");
const customervalidations = require("../validations/customer.js");
const authMW = require("../middlewares/auth.js");

router.post("", customervalidations, customerscontroller.add);
router.post("/login", customerscontroller.login);
router.get("/selectcart",authMW,customerscontroller.selectshoppingcart)
router.get("/:pageId", customerscontroller.profile);
router.post("/addtocart", authMW, customerscontroller.addtoshoppingcart);
router.delete("/remove/:productId", authMW, customerscontroller.removefromcart);
router.put("/:productId", authMW, customerscontroller.updateshoppingCart);

module.exports = router;



