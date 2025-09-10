const Product = require("../model/productModel");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Creating a product with image on the server
exports.createProduct = async (req, res) => {
  try {
    const product = new Product({
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image: req.file.filename,
    });

    const newProduct = await product.save();
    res.status(201).json({ success: true, newProduct });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Getting all the products from the server

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    if (!products) {
      return res
        .status(404)
        .json({ success: false, message: "Products not found" });
    } else {
      return res.status(200).json({ success: true, products });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Getting a single product
exports.getSingle = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findById(id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Products not found" });
    } else {
      return res.status(200).json({ success: true, product });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Updating a product on the server

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Product.findById(id);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Products not found" });
    }
    // Deleting image from the server
    const imagePath = path.join(__dirname, "../upload", item.image);
    fs.unlink(imagePath, (err) => {
      console.log("Something went wrong" + err);
    });

    // Updating the product on the database

    const product = {
      title: req.body.title,
      price: req.body.price,
      description: req.body.description,
      category: req.body.category,
      image: req.file.filename,
    };
    const updated = await Product.findByIdAndUpdate(id, product);
    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Deleting a product from the server

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Product.findById(id);

    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Products not found" });
    }
    // Deleting image from the server
    const imagePath = path.join(__dirname, "../upload", item.image);
    fs.unlink(imagePath, (err) => {
      console.log("Something went wrong" + err);
    });

    // Deleting product from the database

    await Product.findByIdAndDelete(id);
    res
      .status(200)
      .json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
