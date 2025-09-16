const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const Morgan = require("morgan");
const basicUrl = "/api/v1";

const app = express();
const port = process.env.port || 3000;

const errorMW = require("./middlewares/error");
const customersRouter = require("./routers/customer");
const vendorsRouter = require("./routers/vendors");
const productRouter = require("./routers/product");
const addressesRouter = require("./routers/addresses");
const ordersRouters = require("./routers/order");

require("dotenv").config();
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(Morgan("dev"));

app.use("/uploads", express.static("uploads"));

process.on("uncaughtException", (error) => {
  console.log("uncaughtException :: ", error);
});

app.use(`${basicUrl}/vendors`, vendorsRouter);
app.use(`${basicUrl}/products`, productRouter);
app.use(`${basicUrl}/customers`, customersRouter);
app.use(`${basicUrl}/addresses`, addressesRouter);
app.use(`${basicUrl}/orders`, ordersRouters);

app.use(errorMW);

app.listen(port, () => {
  console.log("app is running");
});
