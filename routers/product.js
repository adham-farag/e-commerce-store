const express = require("express");
const router = express.Router();
const ProductValidations = require("../validations/product");
const ProductController = require("../controllers/product");
const authorization = require("../middlewares/auth");
const FileUploads = require("../middlewares/file_upload_MW");

router.post(
  "",
  authorization,
  FileUploads.single("productImage"),
  (request, response, next) => {
    request.body.imageurl = request.file.path;
    console.log("file ::", request.file);
    next();
  },

  ProductValidations,
  ProductController.add
);

router.get("", authorization, ProductController.select);

module.exports = router;
