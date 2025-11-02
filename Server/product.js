const mongoose = require('mongoose');

const ProductSchema = mongoose.Schema({
    Productname: { type: String },
    Description: { type: String },
    Price: { type: Number },
    ImageUrl: { type: String }
});

module.exports = mongoose.model("Product", ProductSchema);
