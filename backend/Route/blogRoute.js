const express = require("express");
const {
  showBlogs,
  showBlog,
  addBlog,
  updatBlog,
  deleteBlog,
} = require("../Controller/blogController");

const broute = express.Router();
broute.post("/add", addBlog);
broute.get("/", showBlogs);
broute.get("/blog/:id", showBlog);

broute.put("/:id", updatBlog);
broute.delete("/:id", deleteBlog);

module.exports = broute;
