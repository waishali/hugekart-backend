const express = require("express");
const Product = require("./Product");

const router = express.Router();

router.post("/add", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json({ message: "Product added" });
});

router.get("/", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

module.exports = router;
