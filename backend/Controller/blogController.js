const mongoose = require("mongoose");
const blogModel = require("../Models/blogModel");

exports.addBlog = async (req, resp) => {
  const new_blog = blogModel(req.body);
  const result = await new_blog.save();
  resp.status(200).json(result);
};

exports.showBlogs = async (req, resp) => {
  const blog = await blogModel.find();
  if (blog != null) {
    resp.status(200).json(blog);
  } else {
    resp.status(404).json({ message: "No Blog" });
  }
};
exports.showBlog = async (req, resp) => {
  const blog = await blogModel.findById(req.params.id);
  if (blog != null) {
    resp.status(200).json(blog);
  } else {
    resp.status(404).json({ message: "No Blog" });
  }
};

exports.updatBlog = async (req, resp) => {
  const blog = await blogModel.findByIdAndUpdate(req.params.id, req.body);
  resp.status(200).json({ message: "Blog Updated..." });
};

exports.deleteBlog = async (req, resp) => {
  const blog = await blogModel.findByIdAndDelete(req.params.id);
  if (blog != null) {
    resp.status(200).json({ message: "Blog Deleted.... " });
  } else {
    resp.status(404).json({ message: "Not found" });
  }
};
