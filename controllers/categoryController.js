const Category = require("../model/categoryModel");

// Create a category
exports.createCategory = async (req, res) => {
  const { name } = req.body;

  try {
    if (!name)
      return res
        .status(404)
        .json({ success: false, message: "Category Name is required" });

    const category = new Category({
      name: req.body.name,
    });

    const newCat = await category.save();
    res.status(201).json({ success: true, newCat });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// Get all the categories
exports.getCategories = async (req, res) => {
  try {
    const category = await Category.find({});
    if (!category) {
      res.status(404).json({ success: false, message: "No categories found" });
    }

    res.status(200).json({ category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// Get a specific category by id

exports.getCategory = async (req, res) => {
  const { id } = req.params;
  try {
    const category = await Category.findById(id);
    if (!category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found" });
    }
    res.status(200).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// Updating a category by id
exports.updateCategory = async (req, res) => {
  const { id } = req.params;

  try {
    // const newCat = new Category({
    //   name: req.body.name,
    // });
    const category = await Category.findByIdAndUpdate(id, req.body);
    res.status(201).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete a category from the database

exports.deleteCategory = async (req, res) => {
  const { id } = req.params;

  try {
    await Category.findByIdAndDelete(id);
    res
      .status(200)
      .json({ success: true, message: "Category Deleted successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
