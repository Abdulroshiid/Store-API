require("dotenv").config();
// async errors
require("express-async-errors");

const express = require("express");
const app = express();

const connetDB = require("./db/connect");

const productsRouter = require("./routes/route");

const notFounMiddleware = require("./middleware/not-found");
const errorMiddleware = require("./middleware/error-handler");

// Middleware
app.use(express.json());

// Routes

app.get("/", (req, res) => {
  res.send("<h1>Store API</h1><a href='api/v1/products'>Products route<a/>");
});

app.use("/api/v1/products", productsRouter);

// Products routes

app.use(notFounMiddleware);
app.use(errorMiddleware);

const port = process.env.PORT || 3000;

const start = async () => {
  try {
    // connectDB
    await connetDB(process.env.MONGO_URI);
    app.listen(port, console.log(`Server is running on port ${port}...`));
  } catch (error) {
    console.log("error");
  }
};

start();
