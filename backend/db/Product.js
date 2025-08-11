const mongoose = require("mongoose");

const productSchema = {
  name: String,
  price: Number,
  category: String,
  userId: String,
  company: String,
};

module.exports = mongoose.model("products", productSchema);
