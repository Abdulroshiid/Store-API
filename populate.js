require("dotenv").config();

const connectDB = require("./db/connect");
const models = require("./models/models");

const jsonProducts = require("./products.json");

const start = async () => {
  // connectDB
  try {
    await connectDB(process.env.MONGO_URI);
    await models.deleteMany();
    await models.create(jsonProducts);
    console.log("Your database have been connected successfully!");
    process.exit(0);
  } catch (error) {
    console.log(error);
    process.exit(0);
  }
};

start();
