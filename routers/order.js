const express = require("express");
const router = express.Router();
const authMW = require("../middlewares/auth");
const controller = require("../controllers/order");

router.get("", authMW, controller.selectOrder);
router.post("", authMW, controller.addorder);
router.post("/confirm/:orderId", authMW, controller.confirmOrder);
router.post("/deliver/:orderId", authMW, controller.deliverOrder);

module.exports = router;
