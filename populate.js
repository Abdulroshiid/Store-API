require("dotenv").config();

const connectDB = require("./db/connect");
const models = require("./models/models");

const jsonProducts = require("./products.json");

const start = async () => {
  // connectDB
  try {
    await connectDB(process.env.MONGO_URI);
    console.log("Connected successfully!");
    await models.deleteMany();
    await models.create(jsonProducts);
  } catch (error) {
    console.log(error);
  }
};

start();
