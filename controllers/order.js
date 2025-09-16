const ordersmodels = require("../models/order");
const customermodels = require("../models/customer");
const productmodels = require("../models/product");
const { request, response } = require("express");

const addorder = async (request, response, next) => {
  try {
    const customerid = request.decodedToken.id;
    const customer = await customermodels.selectOne(
      {
        _id: customerid,
      },
      {
        cart: 1,
      }
    );
    const insert = await ordersmodels.insert({
      products: customer.cart,
      customerid: customer._id,
    });
    const reset = await customermodels.resetcart(customerid);
    return response.status(201).json({
      status: "ok",
      msg: "order inserted",
    });
  } catch (error) {
    next(error);
  }
};

const confirmOrder = async (request, response, next) => {
  try {
    const { orderId } = request.params;
    const order = await ordersmodels.selectOne(
      {
        _id: orderId,
      },
      {
        products: 1,
      }
    );

    const products = order.products;

    for (let i = 0; i < products.length; i++) {
      const product = products[i];
      const selectedproduct = await productmodels.selectOne(
        {
          _id: product.productId,
        },
        {
          currentquantity: 1,
        }
      );
      const newcurrentquantity =
        selectedproduct.currentquantity - product.numberofitems;

      if (newcurrentquantity >= 0) {
        const update = await productmodels.updatecurrentquantity({
          _id: product.productId,
          currentquantity: newcurrentquantity,
        });
      } else {
        continue;
      }
    }
    const confirmedOrder = await ordersmodels.updateOrder(orderId, "confirmed");
    return response.status(201).json({
      status: "ok",
      msg: "Order is confirmed",
    });
  } catch (error) {
    next(error);
  }
};

const deliverOrder = async (request, response, next) => {
  try {
    const { orderId } = request.params;
    const deliverOrder = await ordersmodels.updateOrder(orderId, "delivered");

    if (deliverOrder) {
      return response.status(200).json({
        status: "ok",
        msg: "Order delivered",
      });
    }
    return response.status(404).json({
      status: "error",
      msg: "Order not found ",
    });
  } catch (error) {
    next(error);
  }
};

const selectOrder = async (request, response, next) => {
  try {
    const vendorId = request.decodedToken.id;

    const orders = await ordersmodels.select(vendorId);
    return response.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addorder,
  confirmOrder,
  deliverOrder,
  selectOrder,
};
