const express = require("express");
const { connectDB } = require("./db");
const broute = require("./Route/blogRoute");
const cors = require("cors");

const app = express();
connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
// app.use(session({
//     secret:'test',
//     resave:false,
//     saveUnini
// }))
app.use("/blog", broute);
app.listen(4000, (req, resp) => {
  console.log("Running...");
});
