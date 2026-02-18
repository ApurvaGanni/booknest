
const router = require("express").Router();
const Order = require("../models/Order");

router.post("/", async (req, res) => {
  const order = await Order.create(req.body);
  res.json(order);
});

router.get("/", async (req, res) => {
  const orders = await Order.find().populate("user").populate("items.book");
  res.json(orders);
});

module.exports = router;
