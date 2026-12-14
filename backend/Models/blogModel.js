const mongoose = require("mongoose");

const blogSchema = mongoose.Schema(
  {
    title: String,
    content: String,
    imgUrl: String,
    author: String,
  },
  { timestamps: true },
);

const blogModel = mongoose.model("blog", blogSchema);

module.exports = blogModel;
