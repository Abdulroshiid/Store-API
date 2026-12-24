require("dotenv").config();

const connectDB = require("./db/connect");
const Products = require("./models/models");

const jsonProducts = require("./products.json");

const start = async () => {
  // connectDB
  try {
    await connectDB(process.env.MONGO_URI);
    await Products.deleteMany();
    await Products.create(jsonProducts);
    console.log("Connected successfully!");
  } catch (error) {
    console.log(error);
  }
};

start();
