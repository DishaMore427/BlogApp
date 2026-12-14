const mongoose = require("mongoose");

const connectDB = () => {
  mongoose
    .connect("mongodb://localhost:27017/j2_mern_pro")
    .then(() => {
      console.log("Connected...");
    })
    .catch((err) => {
      console.log(err);
    });
};
module.exports = { connectDB };
