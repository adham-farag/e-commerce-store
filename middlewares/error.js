const { request, response } = require("express");

module.exports = (error, request, response, next) => {
  console.log("error handling in MW");
  return response.status(500).json({
    status: "error",
    msg: `Internal server error ${error.message}`,
  });
};
