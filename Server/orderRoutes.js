const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/810", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// // Define Order Schema and Model
// const orderSchema = new mongoose.Schema({
//   orderId: { type: String, required: true, unique: true },
//   customerName: { type: String, required: true },
//   totalAmount: { type: Number, required: true },
//   products: [
//     {
//       productName: String,
//       quantity: Number,
//       totalPrice: Number,
//     },
//   ],
//   createdAt: { type: Date, default: Date.now },
// });

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true }, // ✅ Add this
  totalAmount: { type: Number, required: true },
  products: [
    {
      productName: String,
      quantity: Number,
      totalPrice: Number,
    },
  ],
  createdAt: { type: Date, default: Date.now },
});


const Order = mongoose.model("Order", orderSchema);

// Default Route
app.get("/", (req, res) => {
  res.send("Hello world");
});

// GET /orders/:email - Get order history for a specific customer
app.get("/orders/:email", async (req, res) => {
  try {
    const orders = await Order.find({ customerEmail: req.params.email }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Error fetching orders", error: err });
  }
});

// GET /admin/orders - Admin can view all orders
app.get("/admin/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Error fetching all orders", error: err });
  }
});


// Create Order Route
// app.post("/create", async (req, res) => {
//   try {
//     const { orderId, customerName, totalAmount, products } = req.body;

//     const order = new Order({
//       orderId,
//       customerName,
//       totalAmount,
//       products,
//     });

//     await order.save();
//     res.status(201).json({ message: "Order saved successfully", order });
//   } catch (error) {
//     console.error("Error saving order:", error);
//     res.status(500).json({ message: "Error saving order", error });
//   }
// });
// POST /create
app.post("/create", async (req, res) => {
  try {
    const { orderId, customerName, customerEmail, totalAmount, products } = req.body;

    const order = new Order({
      orderId,
      customerName,
      customerEmail,
      totalAmount,
      products,
    });

    await order.save();
    res.status(201).json({ message: "Order saved successfully", order });
  } catch (error) {
    console.error("Error saving order:", error);
    res.status(500).json({ message: "Error saving order", error });
  }
});

// Start Server
app.listen(5009, () => {
  console.log("Server listening on port 5009");
});
